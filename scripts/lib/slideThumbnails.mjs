import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const rendererFiles = [
  'src/components/Slide.jsx',
  'src/components/DeckFitCanvas.jsx',
  'src/components/DeckFitCanvas.css',
  'src/components/SmtWorkSlide.jsx',
  'src/components/SmtWorkSlide.css',
  'src/components/CabinetSlide.jsx',
  'src/components/CabinetFrameworkSlide.jsx',
  'src/components/CabinetFrameworkSlide.css',
  'src/components/CabinetCanvas.jsx',
  'src/components/CabinetCanvas.css',
  'src/components/CabinetRoutingSavings.jsx',
  'src/components/CabinetRoutingSavings.css',
  'src/components/CabinetCashReceipts.jsx',
  'src/components/CabinetCashReceipts.css',
  'src/components/CabinetWebsiteVisual.jsx',
  'src/components/CabinetWebsiteVisual.css',
  'src/components/CabinetWorkflowComparison.jsx',
  'src/components/CabinetWorkflowComparison.css',
  'src/components/CabinetHarnessOverview.jsx',
  'src/components/CabinetHarnessOverview.css',
  'src/components/HarnessReleaseCatalog.jsx',
  'src/components/HarnessReleaseCatalog.css',
  'src/data/cabinetWebsiteVisuals.js',
  'src/components/HarnessDefinitionVariants.jsx',
  'src/components/EmbeddedVideo.jsx',
  'src/pages/ThumbnailPage.jsx',
  'src/index.css',
  'tailwind.config.js'
];

export const getRendererKey = async () => {
  const hash = createHash('sha256');
  for (const filename of rendererFiles) hash.update(await readFile(filename));
  return hash.digest('hex');
};
