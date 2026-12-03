import insightsAnswerPipeline from '../assets/figures/insights-answer-pipeline.svg?raw';
import toolsLandscape from '../assets/figures/tools-landscape.svg?raw';
import parasolTransition from '../assets/figures/parasol-transition.svg?raw';
import computeAndModels from '../assets/figures/compute-and-models.svg?raw';
import apiAndRecharge from '../assets/figures/api-and-recharge.svg?raw';
import learnAndConnect from '../assets/figures/learn-and-connect.svg?raw';
import campusAppHosting from '../assets/figures/campus-app-hosting.svg?raw';
import gatewayScale from '../assets/figures/gateway-scale.svg?raw';
import classPlannerUsage from '../assets/figures/class-planner-usage.svg?raw';

// Diagrams are inlined (not <img>) so they render in the deck's Teko and Roboto fonts.
const FIGURES = {
  'insights-answer-pipeline': insightsAnswerPipeline,
  'tools-landscape': toolsLandscape,
  'parasol-transition': parasolTransition,
  'compute-and-models': computeAndModels,
  'api-and-recharge': apiAndRecharge,
  'learn-and-connect': learnAndConnect,
  'campus-app-hosting': campusAppHosting,
  'gateway-scale': gatewayScale,
  'class-planner-usage': classPlannerUsage
};

export default function CabinetFigure({ figure, title }) {
  const svg = FIGURES[figure?.id];
  if (!svg) return null;

  return (
    <div
      className="cabinet-figure__art"
      role="img"
      aria-label={figure.alt || title}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
