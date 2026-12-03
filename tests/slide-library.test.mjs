import test from 'node:test';
import assert from 'node:assert/strict';
import { isSlideVisibleForAudience, normalizeAudienceType } from '../src/data/audiences.js';
import { selectLibrarySlides } from '../src/data/slideLibrary.js';
import { getSlideThumbnailKey } from '../src/data/slideThumbnailKey.js';

const library = [
  { id: 1, slug: 'opening', title: 'Opening', audiences: ['all', 'executive'] },
  { id: 2, slug: 'campus', title: 'Campus tools', audiences: ['LMU'], content: [{ body: 'Compare schedules in TSS', count: 52000 }] },
  { id: 3, slug: 'closing', title: 'Closing', audiences: ['all'] }
];

test('unknown and missing audience tags never reveal the default deck', () => {
  for (const tag of [null, '', ' ', 'exectuive', 'library', 'alll']) {
    assert.equal(normalizeAudienceType(tag), null);
    assert.equal(isSlideVisibleForAudience(library[0], tag), false);
  }
  assert.equal(normalizeAudienceType('  lMu '), 'LMU');
  assert.equal(isSlideVisibleForAudience(library[0], ' EXECUTIVE '), true);
});

test('entire library and default presentation have distinct, ordered selections', () => {
  assert.deepEqual(selectLibrarySlides(library).map((s) => s.id), [1, 2, 3]);
  assert.deepEqual(selectLibrarySlides(library, { audience: 'all' }).map((s) => s.id), [1, 3]);
  assert.deepEqual(selectLibrarySlides(library, { audience: 'LMU' }).map((s) => s.id), [2]);
});

test('search combines content terms with audience selection without changing the library', () => {
  const before = JSON.stringify(library);
  assert.deepEqual(selectLibrarySlides(library, { query: '  TSS  schedules  ' }).map((s) => s.id), [2]);
  assert.deepEqual(selectLibrarySlides(library, { query: '52000' }).map((s) => s.id), [2]);
  assert.deepEqual(selectLibrarySlides(library, { audience: 'all', query: 'TSS' }), []);
  assert.deepEqual(selectLibrarySlides(library, { query: 'missing-topic' }), []);
  assert.equal(JSON.stringify(library), before);
});

test('thumbnail content keys survive JSON key reordering but change with rendered content', () => {
  assert.equal(getSlideThumbnailKey({ title: 'Opening', id: 1 }), getSlideThumbnailKey({ id: 1, title: 'Opening' }));
  assert.notEqual(getSlideThumbnailKey(library[0]), getSlideThumbnailKey({ ...library[0], title: 'Updated opening' }));
  assert.equal(getSlideThumbnailKey(library[0]), getSlideThumbnailKey({ ...library[0], audiences: ['LMU'] }));
});

// --- Views made in the slide library ---------------------------------------
import { readFile } from 'node:fs/promises';
import { baseSlides as slides } from '../src/data/slideDeck.js';
import {
  BUILT_IN_AUDIENCE_TYPES,
  getAudienceLabel,
  getAudienceSlides,
  resetCustomViews,
  setCustomViews,
  slugifyViewLabel,
  validateCustomViews
} from '../src/data/audiences.js';
import {
  applySlideManagerState,
  buildPublishedSlideManagerState,
  createSlideManagerStateModuleContent,
  mergeCustomViews,
  parseSlideManagerStateModule,
  validateSlideManagerState
} from '../src/data/slideManagerStateUtils.js';

const baseSlides = [
  { id: 1, slug: 'opening', title: 'Opening', audiences: ['all', 'executive'] },
  { id: 2, slug: 'campus', title: 'Campus tools', audiences: ['LMU'] },
  { id: 3, slug: 'closing', title: 'Closing', audiences: ['all'] },
  { id: 4, slug: 'retired', title: 'Retired', audiences: ['all'] }
];
const currentState = {
  order: ['opening', 'campus', 'closing'],
  removed: ['retired'],
  audiences: { opening: ['all', 'executive'], campus: ['LMU'], closing: ['all'] }
};
const publish = (request, state = currentState) => buildPublishedSlideManagerState({ baseSlides, currentState: state, ...request });
const validate = (state) => validateSlideManagerState(baseSlides, state, { allowedAudiences: BUILT_IN_AUDIENCE_TYPES });

test('a view name becomes a safe link tag and bad tags are explained', () => {
  assert.equal(slugifyViewLabel('  Board briefing, Dec 9!  '), 'board-briefing-dec-9');
  assert.equal(slugifyViewLabel('Café — Señor'), 'cafe-senor');
  assert.deepEqual(validateCustomViews([{ id: 'board-dec-9', label: 'Board, Dec 9', order: [] }]), []);
  for (const id of ['lmu', 'pk', 'all', 'library', 'manage', 'Has Space', 'UPPER', '-lead', 'a'.repeat(60), '']) {
    assert.notDeepEqual(validateCustomViews([{ id, label: 'X', order: [] }]), [], `expected "${id}" to be refused`);
  }
  assert.notDeepEqual(validateCustomViews([{ id: 'ok', label: '', order: [] }]), []);
  assert.notDeepEqual(validateCustomViews([{ id: 'dup', label: 'A' }, { id: 'dup', label: 'B' }]), []);
  assert.notDeepEqual(validateCustomViews([{ id: 'ok', label: 'A', order: ['missing'] }], { knownSlideKeys: ['opening'] }), []);
});

test('publishing a view adds its tag and order without touching other presentations', () => {
  const { state, errors } = publish({ views: [{ id: 'board', label: 'Board', order: ['closing', 'opening'] }] });
  assert.deepEqual(errors, []);
  assert.deepEqual(validate(state), []);
  assert.deepEqual(state.order, currentState.order);
  assert.deepEqual(state.removed, currentState.removed);
  assert.deepEqual(state.audiences, { opening: ['all', 'executive', 'board'], campus: ['LMU'], closing: ['all', 'board'] });
  assert.deepEqual(state.views, [{ id: 'board', label: 'Board', order: ['closing', 'opening'] }]);

  // The saved file reads back to the same state.
  assert.deepEqual(parseSlideManagerStateModule(createSlideManagerStateModuleContent(state)), state);

  // The view presents in its own order; built-in views keep library order.
  try {
    setCustomViews(state.views);
    const merged = applySlideManagerState(baseSlides, state);
    assert.deepEqual(getAudienceSlides(merged, 'board').map((s) => s.slug), ['closing', 'opening']);
    assert.deepEqual(getAudienceSlides(merged, 'all').map((s) => s.slug), ['opening', 'closing']);
    assert.deepEqual(selectLibrarySlides(merged, { audience: 'board' }).map((s) => s.slug), ['closing', 'opening']);
    assert.equal(getAudienceLabel('board'), 'Board');
    assert.equal(normalizeAudienceType('BOARD'), 'board');
  } finally {
    resetCustomViews();
  }
  assert.equal(normalizeAudienceType('board'), null);
});

test('updating, deleting, and concurrent editing of views merge safely', () => {
  const withBoard = publish({ views: [{ id: 'board', label: 'Board', order: ['closing', 'opening'] }] }).state;

  // Another editor's page, opened before "board" existed, adds its own view.
  const withBoth = publish({ views: [{ id: 'senate-2', label: 'Senate 2', order: ['campus'] }], deletedViewIds: [] }, withBoard).state;
  assert.deepEqual(withBoth.views.map((v) => v.id), ['board', 'senate-2']);
  assert.deepEqual(withBoth.audiences.campus, ['LMU', 'senate-2']);
  assert.deepEqual(validate(withBoth), []);

  // Shrinking a view removes the tag from the slide that left it.
  const shrunk = publish({ views: [{ id: 'board', label: 'Board (final)', order: ['opening'] }] }, withBoth).state;
  assert.deepEqual(shrunk.audiences.closing, ['all']);
  assert.deepEqual(shrunk.views[0], { id: 'board', label: 'Board (final)', order: ['opening'] });
  assert.deepEqual(shrunk.audiences.campus, ['LMU', 'senate-2']);

  // Deleting a view clears its tags and leaves the other view alone.
  const deleted = publish({ deletedViewIds: ['board'] }, shrunk).state;
  assert.deepEqual(deleted.views.map((v) => v.id), ['senate-2']);
  assert.deepEqual(deleted.audiences.opening, ['all', 'executive']);
  assert.deepEqual(validate(deleted), []);

  // Deleting the last view returns the file to its original shape.
  const empty = publish({ deletedViewIds: ['senate-2'] }, deleted).state;
  assert.equal('views' in empty, false);
  assert.deepEqual(empty, { order: currentState.order, removed: currentState.removed, audiences: currentState.audiences });

  assert.deepEqual(mergeCustomViews([{ id: 'a', label: 'A' }], { views: [{ id: 'a', label: 'A2' }], deletedViewIds: ['a'] }).map((v) => v.label), ['A2']);
});

test('a view cannot be published with unknown, removed, or reserved content', () => {
  assert.notDeepEqual(publish({ views: [{ id: 'board', label: 'Board', order: ['no-such-slide'] }] }).errors, []);
  assert.notDeepEqual(publish({ views: [{ id: 'board', label: 'Board', order: ['retired'] }] }).errors, []);
  assert.notDeepEqual(publish({ views: [{ id: 'cabinet', label: 'Cabinet', order: ['opening'] }] }).errors, []);
  assert.notDeepEqual(publish({ views: [{ id: 'board', label: '', order: ['opening'] }] }).errors, []);
});

test('a library save keeps views and a hand-tagged state must agree with its views', () => {
  const withBoard = publish({ views: [{ id: 'board', label: 'Board', order: ['closing', 'opening'] }] }).state;
  const incomingSlides = [
    { id: 3, slug: 'closing', audiences: ['all', 'board'] },
    { id: 1, slug: 'opening', audiences: ['all', 'executive', 'board'] },
    { id: 2, slug: 'campus', audiences: ['LMU'] }
  ];
  const { state, errors } = publish({ incomingSlides, views: [], deletedViewIds: [] }, withBoard);
  assert.deepEqual(errors, []);
  assert.deepEqual(state.order, ['closing', 'opening', 'campus']);
  assert.deepEqual(state.views, withBoard.views);
  assert.deepEqual(validate(state), []);

  const mismatched = { ...withBoard, audiences: { ...withBoard.audiences, campus: ['LMU', 'board'] } };
  assert.notDeepEqual(validate(mismatched), []);
});

test('the checked-in state file is readable by the publish endpoint', async () => {
  const source = await readFile(new URL('../src/data/slideManagerState.js', import.meta.url), 'utf8');
  const parsed = parseSlideManagerStateModule(source);
  assert.ok(parsed.order.length > 0);
  assert.deepEqual(parseSlideManagerStateModule(createSlideManagerStateModuleContent(parsed)), parsed);
  assert.deepEqual(validateSlideManagerState(slides, parsed, { allowedAudiences: BUILT_IN_AUDIENCE_TYPES, strictCoverage: false }), []);
});

// --- The publish endpoint, with GitHub replaced by a stub ---------------------
import handler from '../api/save-slides.js';

const encode = (text) => Buffer.from(text).toString('base64');

const callPublish = async (body, { stateModule, password = 'test-password' } = {}) => {
  // Like the real file, the stub starts with imports the server cannot load.
  const slidesModule = `import { usage } from './gatewayUsage.js';\nexport const slides = ${JSON.stringify(baseSlides)};\n`;
  const stateText = stateModule ?? createSlideManagerStateModuleContent(currentState);
  const puts = [];
  const previousFetch = globalThis.fetch;
  const previousEnv = { ...process.env };
  Object.assign(process.env, { ADMIN_PASSWORD: 'test-password', GITHUB_TOKEN: 'stub', REPO_OWNER: 'o', REPO_NAME: 'r' });

  globalThis.fetch = async (url, options = {}) => {
    const json = (status, payload) => ({ ok: status < 400, status, json: async () => payload });
    if ((options.method || 'GET') === 'PUT') {
      puts.push(JSON.parse(options.body));
      return json(200, { commit: { sha: 'c0ffee1234567' }, content: { sha: 'new-state-sha' } });
    }
    if (String(url).includes('slideManagerState.js')) return json(200, { sha: 'state-sha', content: encode(stateText) });
    if (String(url).includes('slides.js')) return json(200, { sha: 'slides-sha', content: encode(slidesModule) });
    return json(404, {});
  };

  const result = { status: null, body: null };
  const res = { status(code) { result.status = code; return this; }, json(payload) { result.body = payload; return this; } };

  try {
    await handler({ method: 'POST', headers: { authorization: `Bearer ${password}` }, body }, res);
  } finally {
    globalThis.fetch = previousFetch;
    process.env = previousEnv;
  }

  const saved = puts[0] ? parseSlideManagerStateModule(Buffer.from(puts[0].content, 'base64').toString('utf8')) : null;
  return { ...result, puts, saved };
};

test('publish endpoint: a new view is committed to main without changing other presentations', async () => {
  const { status, body, puts, saved } = await callPublish({
    views: [{ id: 'board', label: 'Board', order: ['closing', 'opening'] }],
    deletedViewIds: [],
    base: { slidesSha: 'stale', stateSha: 'stale' }
  });
  assert.equal(status, 200);
  assert.equal(puts.length, 1);
  assert.equal(puts[0].branch, 'main');
  assert.equal(puts[0].sha, 'state-sha');
  assert.equal(puts[0].message, 'Publish view "Board" via slide library');
  assert.equal(body.stateSha, 'new-state-sha');
  assert.deepEqual(saved.order, currentState.order);
  assert.deepEqual(saved.removed, currentState.removed);
  assert.deepEqual(saved.audiences, { opening: ['all', 'executive', 'board'], campus: ['LMU'], closing: ['all', 'board'] });
  assert.deepEqual(saved.views, [{ id: 'board', label: 'Board', order: ['closing', 'opening'] }]);
});

test('publish endpoint: refuses bad passwords, bad views, and stale library saves', async () => {
  const view = { id: 'board', label: 'Board', order: ['opening'] };
  assert.equal((await callPublish({ views: [view] }, { password: 'wrong' })).status, 401);
  assert.equal((await callPublish({})).status, 400);
  assert.equal((await callPublish({ views: 'board' })).status, 400);

  for (const bad of [{ ...view, id: 'cabinet' }, { ...view, id: 'Bad Tag' }, { ...view, order: ['retired'] }, { ...view, order: ['nope'] }, { ...view, label: '' }]) {
    const { status, puts } = await callPublish({ views: [bad] });
    assert.equal(status, 400, JSON.stringify(bad));
    assert.equal(puts.length, 0);
  }

  const incoming = [{ id: 1, slug: 'opening', audiences: ['all'] }, { id: 2, slug: 'campus', audiences: ['LMU'] }, { id: 3, slug: 'closing', audiences: ['all'] }];
  const stale = await callPublish({ slides: incoming, base: { slidesSha: 'older', stateSha: 'state-sha' } });
  assert.equal(stale.status, 409);
  assert.equal(stale.puts.length, 0);

  const fresh = await callPublish({ slides: incoming, base: { slidesSha: 'slides-sha', stateSha: 'state-sha' } });
  assert.equal(fresh.status, 200);
  assert.deepEqual(fresh.saved.audiences.opening, ['all']);

  // A page from before this feature (no views, no base) still saves, and keeps views made since.
  const withBoard = createSlideManagerStateModuleContent(publish({ views: [view] }).state);
  const legacy = await callPublish({ slides: [incoming[2], incoming[0], incoming[1]] }, { stateModule: withBoard });
  assert.equal(legacy.status, 200);
  assert.deepEqual(legacy.saved.order, ['closing', 'opening', 'campus']);
  assert.deepEqual(legacy.saved.views, [view]);
  assert.deepEqual(legacy.saved.audiences.opening, ['all', 'board']);

  // A library save that removes a slide also takes it out of the views that used it.
  const removal = await callPublish({ slides: [incoming[1], incoming[2]], base: { slidesSha: 'slides-sha', stateSha: 'state-sha' } }, { stateModule: withBoard });
  assert.equal(removal.status, 200);
  assert.deepEqual(removal.saved.removed.sort(), ['opening', 'retired']);
  assert.deepEqual(removal.saved.views, [{ ...view, order: [] }]);

  const unchanged = await callPublish({ views: [view] }, { stateModule: withBoard });
  assert.equal(unchanged.status, 200);
  assert.equal(unchanged.body.unchanged, true);
  assert.equal(unchanged.puts.length, 0);
});

// --- Reading src/data/slides.js as text ---------------------------------------
import { parseSlidesModuleSource } from '../src/data/slidesModuleParser.js';
import { getSlideKey } from '../src/data/slideManagerStateUtils.js';

test('slides.js is read without loading its imports', async () => {
  const sample = [
    "import { usage, notes as usageNotes } from './gatewayUsage.js';",
    "import catalog, * as extras from './catalog.js';",
    "import './side-effect.css';",
    'const helper = usage.months.map((month) => month.total * 2);',
    'export const slides = [',
    "  { id: 1, slug: 'one', audiences: ['all'], ...usage, notes: `${usageNotes} and ${helper}`, list: [...extras.items], catalog },",
    "  { id: 2, slug: 'two', audiences: ['LMU'], total: catalog.count + 1 }",
    '];',
    'export const other = slides.length;',
    'export default slides;',
    'export { helper };'
  ].join('\n');
  const parsed = parseSlidesModuleSource(sample);
  // Compared as JSON: the parsed values come from a separate vm realm.
  assert.equal(JSON.stringify(parsed.map((slide) => [slide.slug, slide.audiences])), JSON.stringify([['one', ['all']], ['two', ['LMU']]]));
  assert.throws(() => parseSlidesModuleSource('export const somethingElse = 1;'));
  assert.throws(() => parseSlidesModuleSource('export const slides = [ {'));

  const source = await readFile(new URL('../src/data/slides.js', import.meta.url), 'utf8');
  assert.match(source, /^import /m);
  const describe = (list) => list.map((slide) => [getSlideKey(slide), slide.audiences]);
  assert.equal(JSON.stringify(describe(parseSlidesModuleSource(source))), JSON.stringify(describe(slides)));
});
