// The stable key the slide manager uses for a slide: its slug, or its id when
// a slide has no slug yet.
export const getSlideKey = (slide) => {
  const slug = typeof slide?.slug === 'string' ? slide.slug.trim() : '';
  return slug || String(slide?.id ?? '').trim();
};
