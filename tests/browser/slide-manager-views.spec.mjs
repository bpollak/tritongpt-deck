import { test, expect } from '@playwright/test';

const row = (page, slug) => page.locator(`.slide-library-row[data-slide-slug="${slug}"]`);

const addFromLibrary = async (page, slug) => {
  await page.getByLabel('Search slides', { exact: true }).fill(slug);
  await expect(page.locator('.slide-library-row')).toHaveCount(1);
  const toggle = row(page, slug).locator('.slide-library-view-toggle');
  await expect(toggle).toHaveText('Add to view');
  await toggle.click();
  await expect(toggle).toHaveText('In view');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
};

test('a view is built from library slides, ordered on its own, and previewed before saving', async ({ page }) => {
  await page.goto('/manage', { waitUntil: 'domcontentloaded' });
  const libraryOrder = await page.locator('.slide-library-row').evaluateAll((rows) => rows.map((r) => r.dataset.slideSlug));

  await page.getByRole('button', { name: 'New view', exact: true }).click();
  await page.getByLabel('Name', { exact: true }).fill('Board briefing, Dec 9');
  await expect(page.getByLabel('Link tag', { exact: true })).toHaveValue('board-briefing-dec-9');
  await page.getByRole('button', { name: 'Create view', exact: true }).click();

  const editor = page.getByRole('region', { name: 'View being edited' });
  await expect(editor).toContainText('Editing view: Board briefing, Dec 9');
  await expect(editor).toContainText('0 slides');
  const viewEntry = page.locator('.slide-library-custom-views li[data-view-id="board-briefing-dec-9"]');
  await expect(viewEntry).toContainText('Not published yet');

  // Added in the opposite order to the library, so the view's own order is visible.
  await addFromLibrary(page, 'class-planner-student-schedule');
  await addFromLibrary(page, 'lmu-title');
  await expect(editor).toContainText('2 slides');

  await editor.getByRole('button', { name: 'Review this view (2)', exact: true }).click();
  const rows = page.locator('.slide-library-row');
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toHaveAttribute('data-slide-slug', 'class-planner-student-schedule');
  await expect(rows.nth(0).locator('.slide-library-order')).toHaveText('01');
  await expect(page.getByRole('button', { name: 'Export PDF (2)', exact: true })).toBeEnabled();
  await expect(rows.nth(0).getByRole('button', { name: /^Move .* earlier$/ })).toBeDisabled();
  await expect(rows.nth(0).getByRole('button', { name: /^Remove .*/ })).toHaveCount(1); // only the "In view" toggle

  await rows.nth(1).getByRole('button', { name: /^Move .* earlier$/ }).click();
  await expect(rows.nth(0)).toHaveAttribute('data-slide-slug', 'lmu-title');
  await expect(rows.nth(1)).toHaveAttribute('data-slide-slug', 'class-planner-student-schedule');

  // Reordering inside the view leaves the shared library order alone.
  await page.getByLabel('Presentation', { exact: true }).selectOption('library');
  expect(await page.locator('.slide-library-row').evaluateAll((r) => r.map((el) => el.dataset.slideSlug))).toEqual(libraryOrder);

  // Local preview recognises the new link and follows the view's order.
  const preview = await page.context().newPage();
  await preview.goto('/?audience=board-briefing-dec-9', { waitUntil: 'domcontentloaded' });
  await expect(preview).toHaveURL(/#slide=lmu-title$/);
  await preview.getByRole('button', { name: 'Next slide', exact: true }).click();
  await expect(preview).toHaveURL(/#slide=class-planner-student-schedule$/);
  await expect(preview.getByRole('progressbar', { name: 'Presentation progress' })).toHaveAttribute('aria-valuemax', '2');
  await expect(preview.getByRole('progressbar', { name: 'Presentation progress' })).toHaveAttribute('aria-valuenow', '2');
  await preview.close();

  // Removing a slide from the view and discarding the view restore the starting point.
  await page.getByLabel('Presentation', { exact: true }).selectOption('board-briefing-dec-9');
  await rows.nth(0).locator('.slide-library-view-toggle').click();
  await expect(rows).toHaveCount(1);
  page.once('dialog', (dialog) => dialog.accept());
  await editor.getByRole('button', { name: 'Delete view', exact: true }).click();
  await expect(viewEntry).toHaveCount(0);
  await expect(page.getByLabel('Presentation', { exact: true })).toHaveValue('library');
  await expect(page.locator('.slide-library-row')).toHaveCount(libraryOrder.length);

  const gone = await page.context().newPage();
  await gone.goto('/?audience=board-briefing-dec-9', { waitUntil: 'domcontentloaded' });
  await expect(gone.getByRole('heading', { level: 1 })).toHaveText('This audience link is not recognized.');
  await gone.close();
});

test('a view can start as a copy, and its name and tag are checked', async ({ page }) => {
  await page.goto('/manage', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'New view', exact: true }).click();

  await page.getByLabel('Name', { exact: true }).fill('Cabinet');
  await page.getByRole('button', { name: 'Create view', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('already used by a built-in presentation');

  await page.getByLabel('Name', { exact: true }).fill('Senate follow-up');
  await page.getByLabel('Link tag', { exact: true }).fill('Senate Follow Up');
  await page.getByRole('button', { name: 'Create view', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('lowercase letters, numbers, and hyphens');

  await page.getByLabel('Link tag', { exact: true }).fill('senate-follow-up');
  await page.getByLabel('Start with', { exact: true }).selectOption('senate');
  await page.getByRole('button', { name: 'Create view', exact: true }).click();

  const senateSlugs = await page.evaluate(async () => {
    const { slides } = await import('/src/data/slideDeck.js');
    return slides.filter((slide) => slide.audiences.includes('senate')).map((slide) => slide.slug);
  });
  const rows = page.locator('.slide-library-row');
  await expect(rows).toHaveCount(senateSlugs.length);
  expect(await rows.evaluateAll((r) => r.map((el) => el.dataset.slideSlug))).toEqual(senateSlugs);
  await expect(page.getByLabel('Presentation', { exact: true })).toHaveValue('senate-follow-up');

  // The confirmation names the view and does not warn about other presentations.
  await page.getByRole('button', { name: 'Push to GitHub', exact: true }).click();
  const summary = page.locator('.slide-library-publish-summary');
  await expect(summary).toContainText(`New view: Senate follow-up (${senateSlugs.length} slides)`);
  await expect(summary.locator('.is-warning')).toHaveCount(0);
  await page.getByRole('button', { name: 'Not Yet', exact: true }).click();

  await page.getByRole('button', { name: 'Reset Local Preview', exact: true }).click();
  await expect(page.locator('.slide-library-custom-views li[data-view-id="senate-follow-up"]')).toHaveCount(0);
});

test('the view tools fit a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/manage', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'New view', exact: true }).click();
  await page.getByLabel('Name', { exact: true }).fill('A long name for a view built on a phone, Dec 9');
  await page.getByLabel('Start with', { exact: true }).selectOption('senate');
  await page.getByRole('button', { name: 'Create view', exact: true }).click();
  await expect(page.getByRole('region', { name: 'View being edited' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('button', { name: 'Reset Local Preview', exact: true }).click();
});

// The published site is any host other than localhost. These tests open the dev
// server under another name and stand in for the publish endpoint.
const PUBLISHED_ORIGIN = 'http://deck.test:5192';

const openPublishedLibrary = async (page, respond) => {
  const requests = [];
  await page.route(`${PUBLISHED_ORIGIN}/**`, async (route) => {
    const request = route.request();
    if (new URL(request.url()).pathname === '/api/save-slides') {
      requests.push({ authorization: request.headers().authorization, body: request.postDataJSON() });
      const { status = 200, body } = respond(requests.length);
      return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
    }
    const response = await route.fetch({ url: request.url().replace('deck.test', '127.0.0.1') });
    return route.fulfill({ response });
  });
  await page.goto(`${PUBLISHED_ORIGIN}/manage`, { waitUntil: 'domcontentloaded' });
  return requests;
};

const publish = async (page, password = 'correct horse') => {
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByPlaceholder('Enter admin password').fill(password);
  await page.getByRole('button', { name: 'Publish now', exact: true }).click();
};

test('on the published site a new view is sent on its own and its link is offered', async ({ page }) => {
  const requests = await openPublishedLibrary(page, () => ({
    body: { success: true, commit: 'abc1234def5678', stateSha: 'f'.repeat(40), views: [] }
  }));
  await expect(page.getByRole('button', { name: 'Reset Local Preview' })).toHaveCount(0);

  await page.getByRole('button', { name: 'New view', exact: true }).click();
  await page.getByLabel('Name', { exact: true }).fill('Board briefing, Dec 9');
  await page.getByRole('button', { name: 'Create view', exact: true }).click();
  await addFromLibrary(page, 'class-planner-student-schedule');
  await addFromLibrary(page, 'lmu-title');

  // Before publishing there is no working link to offer.
  const viewEntry = page.locator('.slide-library-custom-views li[data-view-id="board-briefing-dec-9"]');
  await expect(viewEntry).toContainText('Not published yet');
  await expect(viewEntry.getByRole('link')).toHaveCount(0);
  await expect(viewEntry.getByRole('button', { name: /Copy link/ })).toHaveCount(0);
  await expect(row(page, 'lmu-title').locator('.slide-library-thumbnail-link')).toHaveAttribute('href', '/?audience=LMU#slide=lmu-title');

  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  const summary = page.locator('.slide-library-publish-summary');
  await expect(summary).toContainText('New view: Board briefing, Dec 9 (2 slides)');
  await expect(summary.locator('.is-warning')).toHaveCount(0);
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByPlaceholder('Enter admin password').fill('correct horse');
  await page.getByRole('button', { name: 'Publish now', exact: true }).click();

  await expect(page.getByText('Published (commit abc1234). The live site updates in about 2 minutes.')).toBeVisible();
  const links = page.getByRole('list', { name: 'Links to published views' });
  await expect(links).toContainText(`${PUBLISHED_ORIGIN}/?audience=board-briefing-dec-9`);
  await expect(viewEntry).not.toContainText('Not published yet');
  await expect(viewEntry.getByRole('link')).toHaveAttribute('href', '/?audience=board-briefing-dec-9');
  await expect(page.getByRole('button', { name: 'Publish', exact: true })).toBeDisabled();

  expect(requests).toHaveLength(1);
  expect(requests[0].authorization).toBe('Bearer correct horse');
  expect(requests[0].body.slides).toBeUndefined();
  expect(requests[0].body.views).toEqual([
    { id: 'board-briefing-dec-9', label: 'Board briefing, Dec 9', order: ['class-planner-student-schedule', 'lmu-title'] }
  ]);
  expect(requests[0].body.deletedViewIds).toEqual([]);
  expect(requests[0].body.base.slidesSha).toMatch(/^[0-9a-f]{40}$/);
  expect(requests[0].body.base.stateSha).toMatch(/^[0-9a-f]{40}$/);

  // A later edit sends only that view again, with the id the server returned.
  await viewEntry.getByRole('button', { name: 'Edit view Board briefing, Dec 9' }).click();
  await page.locator('.slide-library-row').nth(1).getByRole('button', { name: /^Move .* earlier$/ }).click();
  await expect(viewEntry).toContainText('Unpublished changes');
  await publish(page);
  await expect.poll(() => requests.length).toBe(2);
  expect(requests[1].body.slides).toBeUndefined();
  expect(requests[1].body.views[0].order).toEqual(['lmu-title', 'class-planner-student-schedule']);
  expect(requests[1].body.base.stateSha).toBe('f'.repeat(40));
});

test('on the published site a library change is flagged and a stale page is told to reload', async ({ page }) => {
  const requests = await openPublishedLibrary(page, () => ({
    status: 409,
    body: { error: 'The deck changed after this page was opened', details: 'Reload the slide library to get the current deck, then make the change again.' }
  }));

  await page.getByLabel('Search slides', { exact: true }).fill('class-planner-student-schedule');
  await page.locator('.slide-library-row__summary').click();
  await page.locator('.slide-library-row').getByRole('button', { name: 'Technical', exact: true }).click();

  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(page.locator('.slide-library-publish-summary .is-warning')).toContainText('This affects other presentations');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByPlaceholder('Enter admin password').fill('correct horse');
  await page.getByRole('button', { name: 'Publish now', exact: true }).click();

  await expect(page.getByText('The deck changed after this page was opened: Reload the slide library to get the current deck, then make the change again.')).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(Array.isArray(requests[0].body.slides)).toBe(true);
  expect(requests[0].body.views).toBeUndefined();
  await expect(page.getByRole('button', { name: 'Publish', exact: true })).toBeEnabled();
});
