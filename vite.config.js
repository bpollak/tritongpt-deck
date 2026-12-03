import fs from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { BUILT_IN_AUDIENCE_TYPES } from './src/data/audiences.js'
import {
  buildPublishedSlideManagerState,
  createSlideManagerStateModuleContent,
  parseSlideManagerStateModule,
  validateSlideManagerState
} from './src/data/slideManagerStateUtils.js'
import { parseSlidesModuleSource } from './src/data/slidesModuleParser.js'

const runExecFile = promisify(execFile)
const rootDir = process.cwd()

const readJsonBody = (req) => new Promise((resolve, reject) => {
  let rawBody = ''

  req.on('data', (chunk) => {
    rawBody += chunk
  })

  req.on('end', () => {
    try {
      resolve(rawBody ? JSON.parse(rawBody) : {})
    } catch (error) {
      reject(error)
    }
  })

  req.on('error', reject)
})

const sendJson = (res, statusCode, payload) => {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

const runGit = async (args) => {
  return runExecFile('git', args, { cwd: rootDir })
}

const readSlidesFromDisk = async (slidesSourcePath) => (
  parseSlidesModuleSource(await fs.readFile(slidesSourcePath, 'utf8'))
)

// The id GitHub gives a file's contents. The published slide library sends these
// with a save so the server can tell when the deck changed after the page loaded.
const gitBlobSha = (relativePath) => {
  try {
    const content = readFileSync(path.join(rootDir, relativePath))
    return createHash('sha1').update(`blob ${content.length}\0`).update(content).digest('hex')
  } catch {
    return ''
  }
}

const saveSlidesLocally = async (incomingSlides, { views, deletedViewIds } = {}) => {
  const slidesSourcePath = path.join(rootDir, 'src/data/slides.js')
  const slideManagerStatePath = path.join(rootDir, 'src/data/slideManagerState.js')

  // Re-read slide content from disk and persist only manager-owned state. This
  // prevents a stale panel snapshot from reverting code-side slide edits.
  const diskSlides = await readSlidesFromDisk(slidesSourcePath)
  let currentState
  try {
    currentState = parseSlideManagerStateModule(await fs.readFile(slideManagerStatePath, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const { state: nextState, errors: viewErrors } = buildPublishedSlideManagerState({
    baseSlides: diskSlides,
    currentState,
    incomingSlides,
    views,
    deletedViewIds
  })
  const stateErrors = [...new Set([
    ...viewErrors,
    ...validateSlideManagerState(diskSlides, nextState, { allowedAudiences: BUILT_IN_AUDIENCE_TYPES })
  ])]

  if (stateErrors.length > 0) {
    const error = new Error('Slide manager state validation failed')
    error.validationErrors = stateErrors
    throw error
  }

  // slides.js was read as text (its imports are stubbed), so the full check and
  // the generated files come from the deck check, which loads the real modules.
  // If that check fails, the previous state file is put back.
  let previousContent = null
  try {
    previousContent = await fs.readFile(slideManagerStatePath, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  await fs.writeFile(slideManagerStatePath, createSlideManagerStateModuleContent(nextState), 'utf8')

  try {
    await runExecFile(process.execPath, ['scripts/sync-slide-artifacts.mjs'], { cwd: rootDir })
  } catch (checkError) {
    if (previousContent === null) await fs.rm(slideManagerStatePath, { force: true })
    else await fs.writeFile(slideManagerStatePath, previousContent, 'utf8')

    const error = new Error('Slide validation failed')
    error.validationErrors = [String(checkError.stderr || checkError.stdout || checkError.message).trim()]
    throw error
  }
}

const commitAndPushSlides = async () => {
  const trackedFile = 'src/data/slideManagerState.js'
  const { stdout: statusOutput } = await runGit(['status', '--short', '--', trackedFile])

  if (!statusOutput.trim()) {
    return {
      pushed: false,
      commit: null,
      branch: null,
      message: 'Slides were saved locally. GitHub push skipped because there were no git changes to commit.'
    }
  }

  await runGit(['add', trackedFile])
  await runGit(['commit', '-m', 'Update slide deck via local admin panel', '--', trackedFile])

  const { stdout: commitOutput } = await runGit(['rev-parse', '--short', 'HEAD'])
  const { stdout: branchOutput } = await runGit(['branch', '--show-current'])

  await runGit(['push', 'origin', 'HEAD'])

  return {
    pushed: true,
    commit: commitOutput.trim(),
    branch: branchOutput.trim(),
    message: `Saved locally and pushed commit ${commitOutput.trim()} to ${branchOutput.trim()}.`
  }
}

const localSlideApiPlugin = () => ({
  name: 'local-slide-api',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/api/local-slides', async (req, res) => {
      if (req.method !== 'POST') {
        sendJson(res, 405, { error: 'Method not allowed' })
        return
      }

      try {
        const { slides, views, deletedViewIds, pushToGitHub = false } = await readJsonBody(req)

        // `slides` is left out when only views made in the library changed, so
        // the saved file changes by just those views.
        if (slides !== undefined && !Array.isArray(slides)) {
          sendJson(res, 400, { error: 'Invalid slides data' })
          return
        }

        if (slides === undefined && views === undefined && deletedViewIds === undefined) {
          sendJson(res, 400, { error: 'Nothing to save' })
          return
        }

        await saveSlidesLocally(slides, { views, deletedViewIds })

        if (!pushToGitHub) {
          sendJson(res, 200, {
            success: true,
            savedLocally: true,
            pushed: false,
            message: 'Saved to src/data/slideManagerState.js and refreshed the local deployment artifacts.'
          })
          return
        }

        const pushResult = await commitAndPushSlides()
        sendJson(res, 200, {
          success: true,
          savedLocally: true,
          ...pushResult
        })
      } catch (error) {
        if (error.validationErrors) {
          sendJson(res, 400, {
            error: 'Slide validation failed',
            details: error.validationErrors
          })
          return
        }

        sendJson(res, 500, {
          error: 'Local slide save failed',
          details: error.stderr || error.message
        })
      }
    })
  }
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localSlideApiPlugin()],
  base: '/',
  define: {
    'import.meta.env.DECK_SLIDES_SHA': JSON.stringify(gitBlobSha('src/data/slides.js')),
    'import.meta.env.DECK_STATE_SHA': JSON.stringify(gitBlobSha('src/data/slideManagerState.js')),
  },
  optimizeDeps: {
    exclude: ['jspdf'],
  },
})
