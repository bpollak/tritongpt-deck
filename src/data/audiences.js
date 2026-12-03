export const DEFAULT_AUDIENCE = 'all';

export const AUDIENCE_TYPES = ['all', 'technical', 'executive', 'cabinet', 'cabinet-backup', 'smt', 'smt-work', 'tech-community', 'citizen', 'internal', 'public', 'conference', 'PK', 'regent', 'LMU', 'chancellor', 'chancellors-office', 'senate', 'ir-demo', 'data-stewards-brief'];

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

// A shared slide can carry per-audience field overrides (for example its section
// footer), so one audience can reuse it without changing how another sees it.
export const applyAudienceOverrides = (slide, audienceType) => {
  const targetAudience = normalizeAudienceType(audienceType);
  const override = targetAudience && slide?.audienceOverrides?.[targetAudience];
  return override ? { ...slide, ...override } : slide;
};
