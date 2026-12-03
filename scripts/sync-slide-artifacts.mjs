import path from 'node:path';
import { fileURLToPath } from 'node:url';

import fs from 'node:fs/promises';

import { AUDIENCE_TYPES } from '../src/data/audiences.js';
import { baseSlides, slideManagerState, slides } from '../src/data/slideDeck.js';
import { getSlideKey, validateSlideManagerState } from '../src/data/slideManagerStateUtils.js';
import { parseSlidesModuleSource } from '../src/data/slidesModuleParser.js';
import { validateSlides, writeSlideArtifacts } from './lib/slideArtifacts.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
// The slide library's Publish button reads src/data/slides.js as text on the
// server. Fail here, before a deploy, if that reading would not match the deck.
const checkPublishParser = async () => {
  const describe = (list) => JSON.stringify(list.map((slide) => [getSlideKey(slide), slide.audiences || null]));

  try {
    const source = await fs.readFile(path.join(rootDir, 'src/data/slides.js'), 'utf8');
    return describe(parseSlidesModuleSource(source)) === describe(baseSlides)
      ? []
      : ['The slide library cannot read slide ids, slugs, or audiences from src/data/slides.js. Keep those as plain values in each slide (not from an import or a spread).'];
  } catch (error) {
    return [`The slide library cannot read src/data/slides.js: ${error.message}`];
  }
};

const errors = [
  ...validateSlideManagerState(baseSlides, slideManagerState, { allowedAudiences: AUDIENCE_TYPES }),
  ...(await validateSlides(slides, { rootDir })),
  ...(await checkPublishParser())
];

if (errors.length > 0) {
  console.error('Slide sync failed:\n');
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

const updatedArtifacts = await writeSlideArtifacts(rootDir, slides);

if (updatedArtifacts.length > 0) {
  console.log(`Synchronized slide artifacts: ${updatedArtifacts.join(', ')}`);
} else {
  console.log('Slide artifacts are already up to date.');
}
