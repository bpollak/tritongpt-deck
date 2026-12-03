import { slideManagerState } from './slideManagerState.js';
import { getSlideKey } from './slideKey.js';

export const DEFAULT_AUDIENCE = 'all';

// Views defined in code. Views made in the slide library are stored in
// src/data/slideManagerState.js (`views`) and added to AUDIENCE_TYPES below.
export const BUILT_IN_AUDIENCE_TYPES = ['all', 'technical', 'executive', 'cabinet', 'cabinet-backup', 'smt', 'smt-work', 'tech-community', 'citizen', 'internal', 'public', 'conference', 'PK', 'regent', 'LMU', 'chancellor', 'chancellors-office', 'senate', 'ir-demo', 'data-stewards-brief'];

export const AUDIENCE_COLORS = {
  all: 'bg-gray-500',
  technical: 'bg-blue-500',
  executive: 'bg-purple-500',
  cabinet: 'bg-rose-500',
  'cabinet-backup': 'bg-rose-500',
  smt: 'bg-cyan-600',
  'smt-work': 'bg-cyan-600',
  'tech-community': 'bg-emerald-600',
  'citizen': 'bg-pink-600',
  internal: 'bg-green-500',
  public: 'bg-orange-500',
  conference: 'bg-amber-500',
  'PK': 'bg-teal-500',
  'regent': 'bg-indigo-500',
  'LMU': 'bg-red-700',
  'chancellor': 'bg-sky-700',
  'chancellors-office': 'bg-sky-700',
  'senate': 'bg-indigo-700',
  'ir-demo': 'bg-teal-700',
  'data-stewards-brief': 'bg-amber-700'
};

const CUSTOM_VIEW_COLOR = 'bg-slate-600';

export const getAudienceColor = (audienceType) => AUDIENCE_COLORS[audienceType] || CUSTOM_VIEW_COLOR;

// ---------------------------------------------------------------------------
// Views made in the slide library
// ---------------------------------------------------------------------------

export const VIEW_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_VIEW_ID_LENGTH = 48;
export const MAX_VIEW_LABEL_LENGTH = 80;
export const MAX_CUSTOM_VIEWS = 60;

// Tags that would collide with a route or with the library's own filter value.
const RESERVED_VIEW_IDS = ['library', 'manage'];

const builtInIdsLowerCase = new Set(BUILT_IN_AUDIENCE_TYPES.map((id) => id.toLowerCase()));

const cleanLabel = (label) => String(label ?? '')
  // eslint-disable-next-line no-control-regex
  .replace(/[\u0000-\u001f\u007f]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

// "Board briefing, Dec 9" -> "board-briefing-dec-9"
export const slugifyViewLabel = (label) => cleanLabel(label)
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, MAX_VIEW_ID_LENGTH)
  .replace(/-+$/g, '');

// Keeps only well-formed entries; never throws. Use validateCustomViews to
// explain to a person why an entry is not acceptable.
export const normalizeCustomViews = (views) => {
  if (!Array.isArray(views)) return [];

  const seen = new Set();
  const normalized = [];

  views.forEach((view) => {
    if (!view || typeof view !== 'object') return;
    const id = String(view.id ?? '').trim();
    const label = cleanLabel(view.label);
    if (!id || !label || seen.has(id)) return;
    seen.add(id);

    const order = Array.isArray(view.order)
      ? [...new Set(view.order.map((key) => String(key).trim()).filter(Boolean))]
      : [];

    normalized.push({ id, label, order });
  });

  return normalized;
};

export const validateCustomViews = (views, { knownSlideKeys } = {}) => {
  const errors = [];

  if (views === undefined || views === null) return errors;
  if (!Array.isArray(views)) return ['Views must be a list.'];
  if (views.length > MAX_CUSTOM_VIEWS) {
    errors.push(`There can be at most ${MAX_CUSTOM_VIEWS} views made in the slide library.`);
  }

  const seen = new Set();
  const knownKeys = knownSlideKeys ? new Set(knownSlideKeys) : null;

  views.forEach((view, index) => {
    if (!view || typeof view !== 'object') {
      errors.push(`View ${index + 1} is not valid.`);
      return;
    }

    const id = String(view.id ?? '').trim();
    const label = cleanLabel(view.label);
    const name = label || id || `View ${index + 1}`;

    if (!label) errors.push(`View "${name}" needs a name.`);
    if (label.length > MAX_VIEW_LABEL_LENGTH) {
      errors.push(`View name "${name}" is longer than ${MAX_VIEW_LABEL_LENGTH} characters.`);
    }

    if (!id) {
      errors.push(`View "${name}" needs a link tag.`);
    } else if (id.length > MAX_VIEW_ID_LENGTH || !VIEW_ID_PATTERN.test(id)) {
      errors.push(`Link tag "${id}" can use only lowercase letters, numbers, and hyphens (up to ${MAX_VIEW_ID_LENGTH} characters).`);
    } else if (builtInIdsLowerCase.has(id) || RESERVED_VIEW_IDS.includes(id)) {
      errors.push(`Link tag "${id}" is already used by a built-in presentation.`);
    } else if (seen.has(id)) {
      errors.push(`Link tag "${id}" is used by more than one view.`);
    }
    seen.add(id);

    if (view.order !== undefined && !Array.isArray(view.order)) {
      errors.push(`View "${name}" has an invalid slide order.`);
    } else if (knownKeys && Array.isArray(view.order)) {
      const unknownKeys = view.order.filter((key) => !knownKeys.has(String(key).trim()));
      if (unknownKeys.length > 0) {
        errors.push(`View "${name}" lists slides that are not in the library: ${unknownKeys.join(', ')}.`);
      }
    }
  });

  return errors;
};

// The views shipped with this build.
export const BUNDLED_CUSTOM_VIEWS = normalizeCustomViews(slideManagerState.views);

let customViews = BUNDLED_CUSTOM_VIEWS;

const buildAudienceTypes = () => [...BUILT_IN_AUDIENCE_TYPES, ...customViews.map((view) => view.id)];

// A live binding: it changes when the slide library adds or removes a view in
// this browser session (see setCustomViews).
export let AUDIENCE_TYPES = buildAudienceTypes();

export const getCustomViews = () => customViews;

export const getCustomView = (audienceType) => customViews.find((view) => view.id === audienceType) || null;

export const isCustomView = (audienceType) => Boolean(getCustomView(audienceType));

// Replaces the session's list of library-made views. The slide library calls
// this while a view is being built so that counts, filters, and exports see it
// before it is published.
export const setCustomViews = (views) => {
  customViews = normalizeCustomViews(views);
  AUDIENCE_TYPES = buildAudienceTypes();
  return customViews;
};

export const resetCustomViews = () => setCustomViews(BUNDLED_CUSTOM_VIEWS);

const findCanonicalAudience = (audienceType) => {
  if (!audienceType) return null;

  return AUDIENCE_TYPES.find((candidate) => (
    candidate.toLowerCase() === String(audienceType).trim().toLowerCase()
  )) || null;
};

// Unknown or missing tags must never select a different presentation.
export const normalizeAudienceType = (audienceType) => findCanonicalAudience(audienceType);

export const getAudienceLabel = (audienceType) => {
  if (audienceType === DEFAULT_AUDIENCE) return 'Default presentation';
  if (audienceType === 'cabinet-backup') return 'Cabinet backup';
  if (audienceType === 'smt-work') return 'SMT daily work';
  if (audienceType === 'smt') return 'SMT retreat';
  if (audienceType === 'tech-community') return 'Tech Community';
  if (audienceType === 'chancellor') return 'Chancellor, Nov 3';
  if (audienceType === 'data-stewards-brief') return 'Council of Data Stewards, Dec 1';
  if (audienceType === 'ir-demo') return 'IR report demonstration';
  if (audienceType === 'senate') return 'Senate-Administration Council, Nov 16';
  if (audienceType === 'chancellors-office') return 'Chancellor’s Office, Nov 10';
  const customView = getCustomView(audienceType);
  if (customView) return customView.label;
  return audienceType.charAt(0).toUpperCase() + audienceType.slice(1);
};

export const getEffectiveAudiences = (slide) => (
  Array.isArray(slide?.audiences) && slide.audiences.length > 0
    ? slide.audiences
    : [DEFAULT_AUDIENCE]
);

export const isSlideVisibleForAudience = (slide, audienceType) => {
  const targetAudience = normalizeAudienceType(audienceType);
  if (!targetAudience) return false;
  const audiences = getEffectiveAudiences(slide);

  return audiences.some((audience) => findCanonicalAudience(audience) === targetAudience);
};

// The slides of one presentation, in presentation order. Built-in views follow
// the shared library order. A view made in the slide library can carry its own
// order; slides it does not list keep their library order after the listed ones.
export const getAudienceSlides = (slides, audienceType) => {
  const targetAudience = normalizeAudienceType(audienceType);
  if (!targetAudience) return [];

  const visibleSlides = slides.filter((slide) => isSlideVisibleForAudience(slide, targetAudience));
  const viewOrder = getCustomView(targetAudience)?.order;
  if (!viewOrder || viewOrder.length === 0) return visibleSlides;

  const rankByKey = new Map(viewOrder.map((key, index) => [key, index]));
  const unranked = viewOrder.length;

  return visibleSlides
    .map((slide, index) => ({ slide, index, rank: rankByKey.get(getSlideKey(slide)) ?? unranked }))
    .sort((a, b) => (a.rank - b.rank) || (a.index - b.index))
    .map(({ slide }) => slide);
};

// A shared slide can carry per-audience field overrides (for example its section
// footer), so one audience can reuse it without changing how another sees it.
export const applyAudienceOverrides = (slide, audienceType) => {
  const targetAudience = normalizeAudienceType(audienceType);
  const override = targetAudience && slide?.audienceOverrides?.[targetAudience];
  return override ? { ...slide, ...override } : slide;
};
