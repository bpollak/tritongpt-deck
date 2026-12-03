// Vercel Serverless Function behind the slide library's "Publish" button.
// It saves manager-owned state only (src/data/slideManagerState.js): library
// order, removals, audience tags, and the views made in the slide library.
// Slide content stays in src/data/slides.js and is never written here.
import { BUILT_IN_AUDIENCE_TYPES } from '../src/data/audiences.js';
import {
  buildPublishedSlideManagerState,
  createSlideManagerStateModuleContent,
  parseSlideManagerStateModule,
  validateSlideManagerState
} from '../src/data/slideManagerStateUtils.js';
import { parseSlidesModuleSource } from '../src/data/slidesModuleParser.js';

const decodeGitHubFile = (fileData) => Buffer.from(fileData.content || '', 'base64').toString('utf8');

const describeCommit = ({ views, deletedViewIds, slides }) => {
  const names = (Array.isArray(views) ? views : []).map((view) => String(view?.label || view?.id || '').trim()).filter(Boolean);
  const deletedCount = Array.isArray(deletedViewIds) ? deletedViewIds.length : 0;

  if (Array.isArray(slides)) return 'Update slide manager state via slide library';
  if (names.length === 1 && deletedCount === 0) return `Publish view "${names[0].slice(0, 80)}" via slide library`;
  if (names.length === 0 && deletedCount > 0) return `Remove ${deletedCount} view${deletedCount === 1 ? '' : 's'} via slide library`;
  return 'Update views via slide library';
};

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD is not configured on the server' });
  }

  // Basic auth check
  const authHeader = req.headers.authorization;
  const expectedAuth = `Bearer ${adminPassword}`;

  if (!authHeader) {
    return res.status(401).json({ error: 'Missing authorization header' });
  }

  if (authHeader !== expectedAuth) {
    return res.status(401).json({ error: 'Unauthorized: invalid admin password' });
  }

  try {
    const { slides, views, deletedViewIds, base } = req.body || {};
    const hasSlides = slides !== undefined && slides !== null;
    const hasViewChanges = views !== undefined || deletedViewIds !== undefined;

    if (hasSlides && !Array.isArray(slides)) {
      return res.status(400).json({ error: 'Invalid slides data' });
    }

    if (!hasSlides && !hasViewChanges) {
      return res.status(400).json({ error: 'Nothing to save' });
    }

    if ((views !== undefined && !Array.isArray(views)) || (deletedViewIds !== undefined && !Array.isArray(deletedViewIds))) {
      return res.status(400).json({ error: 'Invalid views data' });
    }

    // GitHub API setup
    const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
    const REPO_OWNER = process.env.REPO_OWNER || 'bpollak';
    const REPO_NAME = process.env.REPO_NAME || 'tritongpt-deck';
    const SLIDES_FILE_PATH = 'src/data/slides.js';
    const STATE_FILE_PATH = 'src/data/slideManagerState.js';
    const BRANCH = 'main';

    if (!GITHUB_TOKEN) {
      return res.status(500).json({ error: 'GITHUB_TOKEN is not configured on the server' });
    }

    const getRepoFile = async (filePath, { required = true } = {}) => {
      const response = await fetch(
        `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}?ref=${BRANCH}`,
        {
          headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json'
          }
        }
      );

      if (!response.ok) {
        if (!required && response.status === 404) return null;
        throw new Error(`Failed to fetch ${filePath}`);
      }

      return response.json();
    };

    const slidesFileData = await getRepoFile(SLIDES_FILE_PATH);
    const stateFileData = await getRepoFile(STATE_FILE_PATH, { required: false });

    // Replacing the library order and tags from a page that was opened before
    // the deck last changed would undo that change, so it is refused. Saving
    // only library-made views merges into the current state and needs no check.
    if (hasSlides && base && (
      (base.slidesSha && base.slidesSha !== slidesFileData.sha)
      || (base.stateSha && stateFileData?.sha && base.stateSha !== stateFileData.sha)
    )) {
      return res.status(409).json({
        error: 'The deck changed after this page was opened',
        details: 'Reload the slide library to get the current deck, then make the change again.'
      });
    }

    const baseSlides = parseSlidesModuleSource(decodeGitHubFile(slidesFileData));
    const currentState = stateFileData ? parseSlideManagerStateModule(decodeGitHubFile(stateFileData)) : undefined;
    const { state: nextState, errors: viewErrors } = buildPublishedSlideManagerState({
      baseSlides,
      currentState,
      incomingSlides: hasSlides ? slides : undefined,
      views,
      deletedViewIds
    });
    const validationErrors = [
      ...viewErrors,
      ...validateSlideManagerState(baseSlides, nextState, { allowedAudiences: BUILT_IN_AUDIENCE_TYPES })
    ];

    if (validationErrors.length > 0) {
      return res.status(400).json({
        error: 'Slide manager state validation failed',
        details: [...new Set(validationErrors)]
      });
    }

    const fileContent = createSlideManagerStateModuleContent(nextState);

    if (stateFileData && fileContent === decodeGitHubFile(stateFileData)) {
      return res.status(200).json({
        success: true,
        unchanged: true,
        message: 'Nothing changed, so nothing was published',
        stateSha: stateFileData.sha,
        views: nextState.views || []
      });
    }

    const body = {
      message: describeCommit({ views, deletedViewIds, slides: hasSlides ? slides : undefined }),
      content: Buffer.from(fileContent).toString('base64'),
      branch: BRANCH
    };

    if (stateFileData?.sha) {
      body.sha = stateFileData.sha;
    }

    // Update the manager-owned state file. Slide content stays in src/data/slides.js.
    const updateResponse = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${STATE_FILE_PATH}`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${GITHUB_TOKEN}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      }
    );

    if (!updateResponse.ok) {
      const errorData = await updateResponse.json();
      if (updateResponse.status === 409) {
        return res.status(409).json({
          error: 'Someone else published at the same moment',
          details: 'Wait a few seconds and publish again.'
        });
      }
      if (errorData?.message?.includes('Resource not accessible by personal access token')) {
        return res.status(500).json({
          error: 'Failed to update file: GITHUB_TOKEN lacks Contents write permission for this repository',
          details: errorData
        });
      }
      return res.status(500).json({ error: 'Failed to update file', details: errorData });
    }

    const result = await updateResponse.json();

    return res.status(200).json({
      success: true,
      message: 'Slides updated successfully',
      commit: result.commit.sha,
      stateSha: result.content?.sha || null,
      views: nextState.views || []
    });

  } catch (error) {
    console.error('Error saving slides:', error);
    return res.status(500).json({ error: 'Internal server error', details: error.message });
  }
}
