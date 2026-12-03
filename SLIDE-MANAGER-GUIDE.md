# Slide library

Open `/manage` on the local or published application.

## Find and preview

- Use **Deck views** at the top of the manager to open any audience's complete presentation in a new tab. Each quick link shows its full slide count, independently of the search and presentation filters below. A zero count indicates an empty view.
- Search titles, topics, references, or text within a slide. Multiple search words must all match.
- Choose **Entire library** to see every managed slide, or choose **Default presentation** or another audience to see its assigned slides.
- The list stays in shared deck order. The number on each thumbnail is its position in the entire library.
- Select a thumbnail to open that exact slide with a compatible audience link.
- Select a row’s title or **Details & audiences** with a mouse, Enter, or Space to expand it. Technical references and layout names are under **Slide reference and layout**.
- New slides without a current thumbnail show an **Open slide preview** fallback. Maintainers regenerate thumbnails with `npm run thumbnails` after content or layout changes.

## Make a new view

A view is a presentation with its own link, built from slides already in the library. Making one does not change any other presentation.

1. Choose **New view**. Give it a name (for example "Board briefing, Dec 9"). The link tag is filled in from the name and can be edited; it becomes the end of the link, `?audience=board-briefing-dec-9`. To begin from an existing presentation, pick it under **Start with**.
2. While **Editing view** is shown, every slide has an **Add to view** button. Search or filter the library, then add the slides you want.
3. Choose **Review this view** to see only its slides. Here the arrows change the order of this view only, and the numbers on the thumbnails are positions in this view. **In view** removes a slide from the view; the slide stays in the library.
4. Choose **Publish** and enter the admin password. The confirmation lists exactly what will be published. After about two minutes the link shown under the status message works; **Copy link** copies it.

Views made here are listed under **Views made here**, with **Edit** and **Copy link**. A view that has not been published, or has changes that have not been published, is labelled. **Delete view** removes a view and its link; its slides stay in the library.

Things to know:

- Anyone who has a published view's link can open it, and the deck's repository is public. Do not put a confidential audience or topic in a view's name.
- A view can only use slides that exist. New slides and changes to a slide's content are made in `src/data/slides.js`.
- On the published site there is no preview of an unpublished view. Check the slide list in **Review this view**, or use **Export PDF**, before publishing. On localhost the view's link previews immediately.
- Publishing only views made here is merged into the current deck on the server, so it works from a page that has been open for a while. Publishing a change to the library order, a removal, or a built-in presentation is refused if the deck changed after the page was opened; reload and make the change again.

## Export

PDF and PowerPoint include exactly the slides currently in the list, in that order. Both the presentation selector and text search narrow the export. Counts appear on the export buttons and in the scope description. Clear the search to export the full selected presentation.

**Preview full presentation** opens the complete audience deck, not the search results. Its label states the full count. Entire library has no equivalent shared audience link.

## Change the shared library

Expand a slide to edit its audience assignments. Unless a view made in the library is selected under **Presentation**, the up/down buttons move a slide one position in the entire library, including when search or audience filters hide neighboring slides. The remove button removes it from the entire library, after confirmation. These actions affect shared ordering or assignments, not an independent event deck. At least one audience remains selected.

On localhost, changes are mirrored to browser-local preview state. **Save to Repo** writes `src/data/slideManagerState.js`. **Push to GitHub** separately confirms the manager-owned change before committing and pushing it. On the published site the button is **Publish**; changes remain in the current page until published with the configured admin password.

**Copy to Clipboard** and **Download State** contain the complete manager state, independently of text search or the presentation filter. They belong in `src/data/slideManagerState.js`; never replace `src/data/slides.js` with this output. PDF and PowerPoint exports do not save or publish configuration changes.

## Verification

`npm run check:deck` validates source IDs, stable slugs, audience tags, views made in the library, and local media references, confirms that the Publish endpoint can read `src/data/slides.js`, then regenerates ignored deployment data. `npm run build` produces the app. `npm test` and `npm run test:browser` cover library selection, routing, navigation, mobile reading, and document export behavior. `npm run check:thumbnails` detects missing or outdated content previews.

Publication follows the existing human approval process. A successful GitHub save is not proof that the production deployment is live. Verify the resulting production link after deployment.
