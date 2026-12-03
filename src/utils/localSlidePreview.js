import { slides as defaultSlides } from '../data/slideDeck';
import { normalizeCustomViews, resetCustomViews, setCustomViews } from '../data/audiences';

export const LOCAL_SLIDE_PREVIEW_KEY = 'ucsd-presentation.local-slide-preview';
export const LOCAL_VIEW_PREVIEW_KEY = 'ucsd-presentation.local-view-preview';
export const LOCAL_SLIDE_PREVIEW_EVENT = 'ucsd-presentation:local-slide-preview-updated';

const LOCAL_PREVIEW_HOSTS = new Set(['localhost', '127.0.0.1']);

export const isLocalPreviewHost = () => {
  if (typeof window === 'undefined') return false;
  return LOCAL_PREVIEW_HOSTS.has(window.location.hostname);
};

const hasMatchingInventory = (candidateSlides, sourceSlides) => {
  if (!Array.isArray(candidateSlides) || candidateSlides.length !== sourceSlides.length) {
    return false;
  }

  return sourceSlides.every((slide, index) => String(slide.id) === String(candidateSlides[index]?.id));
};

export const readLocalSlidePreview = (sourceSlides = defaultSlides) => {
  if (!isLocalPreviewHost()) return null;

  try {
    const rawValue = window.localStorage.getItem(LOCAL_SLIDE_PREVIEW_KEY);
    if (!rawValue) return null;

    const parsedValue = JSON.parse(rawValue);
    return hasMatchingInventory(parsedValue, sourceSlides) ? parsedValue : null;
  } catch {
    return null;
  }
};

export const writeLocalSlidePreview = (slides) => {
  if (!isLocalPreviewHost()) return;

  window.localStorage.setItem(LOCAL_SLIDE_PREVIEW_KEY, JSON.stringify(slides));
  window.dispatchEvent(new CustomEvent(LOCAL_SLIDE_PREVIEW_EVENT));
};

// Views made in the slide library but not yet saved. On localhost they are kept
// beside the slide preview so a preview tab recognizes the new audience link.
export const readLocalViewPreview = () => {
  if (!isLocalPreviewHost()) return null;

  try {
    const rawValue = window.localStorage.getItem(LOCAL_VIEW_PREVIEW_KEY);
    if (!rawValue) return null;

    const parsedValue = JSON.parse(rawValue);
    return Array.isArray(parsedValue) ? normalizeCustomViews(parsedValue) : null;
  } catch {
    return null;
  }
};

export const writeLocalViewPreview = (views) => {
  if (!isLocalPreviewHost()) return;

  window.localStorage.setItem(LOCAL_VIEW_PREVIEW_KEY, JSON.stringify(normalizeCustomViews(views)));
  window.dispatchEvent(new CustomEvent(LOCAL_SLIDE_PREVIEW_EVENT));
};

// Registers the previewed views (or restores the built ones) for this tab.
export const syncLocalViewPreview = () => {
  if (!isLocalPreviewHost()) return;

  const previewViews = readLocalViewPreview();
  if (previewViews) setCustomViews(previewViews);
  else resetCustomViews();
};

export const clearLocalSlidePreview = () => {
  if (!isLocalPreviewHost()) return;

  window.localStorage.removeItem(LOCAL_VIEW_PREVIEW_KEY);
  resetCustomViews();
  window.localStorage.removeItem(LOCAL_SLIDE_PREVIEW_KEY);
  window.dispatchEvent(new CustomEvent(LOCAL_SLIDE_PREVIEW_EVENT));
};

// Apply any previewed views before the first render reads the audience link.
syncLocalViewPreview();
