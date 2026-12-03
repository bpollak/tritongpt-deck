import { DEFAULT_AUDIENCE, normalizeCustomViews, validateCustomViews } from './audiences.js';
import { getSlideKey } from './slideKey.js';

export { getSlideKey };

// `views` (presentations made in the slide library) is written only when at
// least one exists, so a deck without any keeps its original file shape.
export const EMPTY_SLIDE_MANAGER_STATE = Object.freeze({
  order: [],
  removed: [],
  audiences: {}
});

const asArray = (value) => (Array.isArray(value) ? value : []);

const uniqueValues = (values) => [...new Set(values.filter(Boolean))];

export const normalizeAudienceList = (audiences, fallback = [DEFAULT_AUDIENCE]) => {
  const normalized = uniqueValues(asArray(audiences).map((audience) => String(audience).trim()));
  return normalized.length > 0 ? normalized : fallback;
};

export const normalizeSlideManagerState = (state = EMPTY_SLIDE_MANAGER_STATE) => {
  const views = normalizeCustomViews(state?.views);

  return {
    order: uniqueValues(asArray(state?.order).map((key) => String(key).trim())),
    removed: uniqueValues(asArray(state?.removed).map((key) => String(key).trim())),
    audiences: Object.fromEntries(
      Object.entries(state?.audiences || {})
        .map(([key, audiences]) => [
          String(key).trim(),
          normalizeAudienceList(audiences)
        ])
        .filter(([key]) => Boolean(key))
    ),
    ...(views.length > 0 ? { views } : {})
  };
};

export const buildSlideManagerStateFromSlides = (baseSlides, managedSlides, { views } = {}) => {
  const baseKeys = new Set(baseSlides.map(getSlideKey).filter(Boolean));
  const order = managedSlides.map(getSlideKey).filter(Boolean);
  const visibleKeys = new Set(order);
  const removed = [...baseKeys].filter((key) => !visibleKeys.has(key));

  const audiences = Object.fromEntries(
    managedSlides
      .map((slide) => [
        getSlideKey(slide),
        normalizeAudienceList(slide.audiences)
      ])
      .filter(([key]) => Boolean(key))
  );

  return normalizeSlideManagerState({ order, removed, audiences, views });
};

// Makes the library-made views in `state` match `views` exactly: each view's
// `order` is both its membership and its slide order, and slide tags are
// rewritten to agree. Tags for built-in presentations, the library order, and
// removals are left exactly as they are, so publishing a view cannot change any
// other presentation. `previousViews` names views whose tags should be cleared
// even when they are no longer in `views` (a deleted view).
export const applyViewsToSlideManagerState = (baseSlides, state, views, { previousViews } = {}) => {
  const normalizedState = normalizeSlideManagerState(state);
  const baseByKey = new Map(baseSlides.map((slide) => [getSlideKey(slide), slide]));
  const removedKeys = new Set(normalizedState.removed);
  const isAvailable = (key) => baseByKey.has(key) && !removedKeys.has(key);

  const nextViews = normalizeCustomViews(views).map((view) => ({
    ...view,
    order: view.order.filter(isAvailable)
  }));

  const libraryViewIds = new Set([
    ...normalizeCustomViews(normalizedState.views).map((view) => view.id),
    ...normalizeCustomViews(previousViews).map((view) => view.id),
    ...nextViews.map((view) => view.id)
  ]);

  const viewIdsByKey = new Map();
  nextViews.forEach((view) => {
    view.order.forEach((key) => {
      viewIdsByKey.set(key, [...(viewIdsByKey.get(key) || []), view.id]);
    });
  });

  const keysToWrite = uniqueValues([...Object.keys(normalizedState.audiences), ...viewIdsByKey.keys()]);
  const audiences = Object.fromEntries(keysToWrite.map((key) => {
    const baseAudiences = normalizeAudienceList(baseByKey.get(key)?.audiences);
    const withoutLibraryViews = (list) => list.filter((audience) => !libraryViewIds.has(audience));
    const current = normalizeAudienceList(normalizedState.audiences[key], baseAudiences);
    let builtIn = withoutLibraryViews(current);
    if (builtIn.length === 0) builtIn = withoutLibraryViews(baseAudiences);
    const viewIds = viewIdsByKey.get(key) || [];
    const combined = [...builtIn, ...viewIds];

    return [key, combined.length > 0 ? combined : [DEFAULT_AUDIENCE]];
  }));

  return normalizeSlideManagerState({ ...normalizedState, audiences, views: nextViews });
};

// Combines the views already saved with one editor's changes. A view the editor
// did not send is kept as it is, so a page opened before someone else added a
// view cannot remove that view.
export const mergeCustomViews = (currentViews, { views, deletedViewIds } = {}) => {
  const upserts = normalizeCustomViews(views);
  const upsertById = new Map(upserts.map((view) => [view.id, view]));
  const deleted = new Set((Array.isArray(deletedViewIds) ? deletedViewIds : []).map((id) => String(id).trim()));
  const current = normalizeCustomViews(currentViews);
  const currentIds = new Set(current.map((view) => view.id));

  return [
    ...current
      .filter((view) => !deleted.has(view.id) || upsertById.has(view.id))
      .map((view) => upsertById.get(view.id) || view),
    ...upserts.filter((view) => !currentIds.has(view.id))
  ];
};

// The state to save for one publish request.
// - `incomingSlides` (optional) replaces the library order, removals, and tags.
//   Leave it out when only library-made views changed.
// - `views` / `deletedViewIds` (optional) add, replace, or delete those views.
export const buildPublishedSlideManagerState = ({ baseSlides, currentState, incomingSlides, views, deletedViewIds }) => {
  const current = normalizeSlideManagerState(currentState);
  const changesViews = views !== undefined || deletedViewIds !== undefined;
  const nextViews = changesViews ? mergeCustomViews(current.views, { views, deletedViewIds }) : current.views;
  const errors = [];

  let nextState = Array.isArray(incomingSlides)
    ? buildSlideManagerStateFromSlides(baseSlides, incomingSlides, { views: current.views })
    : current;

  if (changesViews) {
    const removedKeys = new Set(nextState.removed);
    // Check what was sent as sent, before normalizing drops malformed entries.
    errors.push(...validateCustomViews(views, {
      knownSlideKeys: baseSlides.map(getSlideKey).filter((key) => key && !removedKeys.has(key))
    }));
    errors.push(...validateCustomViews(nextViews));
  }

  // Slide tags always follow the views. This also repairs a library save from a
  // page that predates a view, and drops a slide the save removed from any view.
  if (changesViews || (nextViews || []).length > 0) {
    nextState = applyViewsToSlideManagerState(baseSlides, nextState, nextViews || [], { previousViews: current.views });
  }

  return { state: nextState, errors: [...new Set(errors)] };
};

// Reads the module text written by createSlideManagerStateModuleContent.
export const parseSlideManagerStateModule = (source) => {
  const start = String(source).indexOf('{');
  const end = String(source).lastIndexOf('};');

  if (start < 0 || end < start) {
    throw new Error('Could not parse src/data/slideManagerState.js');
  }

  try {
    return normalizeSlideManagerState(JSON.parse(String(source).slice(start, end + 1)));
  } catch {
    throw new Error('Could not parse src/data/slideManagerState.js');
  }
};

export const applySlideManagerState = (baseSlides, state) => {
  const normalizedState = normalizeSlideManagerState(state);
  const baseByKey = new Map(baseSlides.map((slide) => [getSlideKey(slide), slide]));
  const removedKeys = new Set(normalizedState.removed);
  const emittedKeys = new Set();
  const mergedSlides = [];

  normalizedState.order.forEach((key) => {
    if (removedKeys.has(key) || emittedKeys.has(key)) return;

    const slide = baseByKey.get(key);
    if (!slide) return;

    emittedKeys.add(key);
    mergedSlides.push({
      ...slide,
      audiences: normalizeAudienceList(normalizedState.audiences[key], slide.audiences || [DEFAULT_AUDIENCE])
    });
  });

  baseSlides.forEach((slide) => {
    const key = getSlideKey(slide);
    if (!key || removedKeys.has(key) || emittedKeys.has(key)) return;

    mergedSlides.push({
      ...slide,
      audiences: normalizeAudienceList(normalizedState.audiences[key], slide.audiences || [DEFAULT_AUDIENCE])
    });
  });

  return mergedSlides;
};

export const validateSlideManagerState = (
  baseSlides,
  state,
  { allowedAudiences, strictCoverage = true } = {}
) => {
  const errors = [];
  const normalizedState = normalizeSlideManagerState(state);
  const allowedAudienceSet = allowedAudiences
    ? new Set([...allowedAudiences, ...(normalizedState.views || []).map((view) => view.id)])
    : null;
  const baseKeys = baseSlides.map(getSlideKey);
  const baseKeySet = new Set();

  baseKeys.forEach((key, index) => {
    if (!key) {
      errors.push(`slides[${index}] is missing a stable slug/id key.`);
      return;
    }

    if (baseKeySet.has(key)) {
      errors.push(`Duplicate slide manager key "${key}" in src/data/slides.js.`);
    }

    baseKeySet.add(key);
  });

  const orderSet = new Set();
  normalizedState.order.forEach((key) => {
    if (orderSet.has(key)) {
      errors.push(`Duplicate key "${key}" in slide manager order.`);
    }
    orderSet.add(key);

    if (!baseKeySet.has(key)) {
      errors.push(`Slide manager order references unknown slide "${key}".`);
    }
  });

  const removedSet = new Set();
  normalizedState.removed.forEach((key) => {
    if (removedSet.has(key)) {
      errors.push(`Duplicate key "${key}" in removed slides.`);
    }
    removedSet.add(key);

    if (!baseKeySet.has(key)) {
      errors.push(`Removed slides reference unknown slide "${key}".`);
    }

    if (orderSet.has(key)) {
      errors.push(`Slide "${key}" cannot be both ordered and removed.`);
    }
  });

  Object.entries(normalizedState.audiences).forEach(([key, audiences]) => {
    if (!baseKeySet.has(key)) {
      errors.push(`Audience settings reference unknown slide "${key}".`);
      return;
    }

    if (allowedAudienceSet) {
      const unknownAudiences = audiences.filter((audience) => !allowedAudienceSet.has(audience));
      if (unknownAudiences.length > 0) {
        errors.push(`Slide "${key}" has unsupported audiences: ${unknownAudiences.join(', ')}.`);
      }
    }
  });

  if (normalizedState.views) {
    errors.push(...validateCustomViews(state?.views, {
      knownSlideKeys: [...baseKeySet].filter((key) => !removedSet.has(key))
    }));

    normalizedState.views.forEach((view) => {
      const listed = new Set(view.order);
      const tagged = Object.entries(normalizedState.audiences)
        .filter(([, audiences]) => audiences.includes(view.id))
        .map(([key]) => key);
      const untagged = view.order.filter((key) => !normalizedState.audiences[key]?.includes(view.id));
      const unlisted = tagged.filter((key) => !listed.has(key));

      if (untagged.length > 0 || unlisted.length > 0) {
        errors.push(`View "${view.label}" does not match its slide tags (${[...untagged, ...unlisted].join(', ')}).`);
      }
    });
  }

  if (strictCoverage) {
    const missingKeys = [...baseKeySet].filter((key) => !orderSet.has(key) && !removedSet.has(key));
    if (missingKeys.length > 0) {
      errors.push(`Slide manager state is missing slides: ${missingKeys.join(', ')}.`);
    }
  }

  return errors;
};

export const createSlideManagerStateModuleContent = (state) => {
  const normalizedState = normalizeSlideManagerState(state);
  return `export const slideManagerState = ${JSON.stringify(normalizedState, null, 2)};\n\nexport default slideManagerState;\n`;
};
