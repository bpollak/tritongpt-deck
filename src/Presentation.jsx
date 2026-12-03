import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Slide from './components/Slide';
import './ChancellorPresentation.css';
import TranscriptionOverlay from './components/TranscriptionOverlay';
import { slides as defaultSlides } from './data/slideDeck';
import { applyAudienceOverrides, getAudienceSlides, normalizeAudienceType } from './data/audiences';
import { findSlideIndexByPermalink, getSlidePermalinkValue } from './data/slidePermalinks';
import { LOCAL_SLIDE_PREVIEW_EVENT, LOCAL_SLIDE_PREVIEW_KEY, LOCAL_VIEW_PREVIEW_KEY, isLocalPreviewHost, readLocalSlidePreview, syncLocalViewPreview } from './utils/localSlidePreview';

// Utility function to filter slides based on audience
const filterSlidesByAudience = (slides, audienceType) => {
  return getAudienceSlides(slides, audienceType);
};

const getSlideRefFromHash = () => {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const slideRef = params.get('slide');
  return slideRef && slideRef.trim() ? slideRef.trim() : null;
};

const buildSlideHash = (slideRef) => {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));

  if (slideRef === undefined || slideRef === null || slideRef === '') {
    params.delete('slide');
  } else {
    params.set('slide', String(slideRef));
  }

  const hash = params.toString();
  return hash ? `#${hash}` : '';
};

const getSlideVideoInfo = (slide) => {
  if (!slide?.videoSrc) return null;
  return {
    src: slide.videoSrc,
    poster: slide.poster || null,
  };
};

const NEXT_SLIDE_KEYS = new Set([
  'ArrowRight',
  'ArrowDown',
  'PageDown',
  ' ',
  'Spacebar',
  'Enter',
  'N',
  'n',
  'j',
  'J',
  'MediaTrackNext',
  'BrowserForward'
]);

const PREVIOUS_SLIDE_KEYS = new Set([
  'ArrowLeft',
  'ArrowUp',
  'PageUp',
  'Backspace',
  'P',
  'p',
  'k',
  'K',
  'MediaTrackPrevious',
  'BrowserBack'
]);

// Typing targets keep every key. Buttons, links, and media keep only Enter/Space,
// so a presenter remote's page and arrow keys still move the deck after a click.
const isTypingTarget = (target) => {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || !!target.closest('input, textarea, select, [role="slider"], [role="textbox"]');
};

const isControlTarget = (target) => (
  target instanceof HTMLElement && !!target.closest('button, a[href], summary, video, audio, [role="button"]')
);

const BLANK_KEYS = new Set(['b', 'B', '.']);

const Presentation = () => {
  const [currentSlideRef, setCurrentSlideRef] = useState(() => getSlideRefFromHash());
  const isPopstateNav = useRef(false);
  const [direction, setDirection] = useState(0);
  const [blank, setBlank] = useState(false);
  const [slidesData, setSlidesData] = useState(() => readLocalSlidePreview(defaultSlides) || defaultSlides);

  // Get audience type from URL parameter.
  // Returns null if no audience is specified — used as a guardrail so visiting
  // the root URL does not display the entire deck unfiltered.
  const audienceType = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get('audience') || '').trim();
    return raw || null;
  }, []);
  const validAudience = normalizeAudienceType(audienceType);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, []);

  useEffect(() => {
    if (!isLocalPreviewHost()) return;

    const syncSlidesFromLocalPreview = () => {
      syncLocalViewPreview();
      const previewSlides = readLocalSlidePreview(defaultSlides);
      setSlidesData(previewSlides || defaultSlides);
    };

    const handleStorage = (event) => {
      if (event.key && event.key !== LOCAL_SLIDE_PREVIEW_KEY && event.key !== LOCAL_VIEW_PREVIEW_KEY) return;
      syncSlidesFromLocalPreview();
    };

    syncSlidesFromLocalPreview();
    window.addEventListener('storage', handleStorage);
    window.addEventListener(LOCAL_SLIDE_PREVIEW_EVENT, syncSlidesFromLocalPreview);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(LOCAL_SLIDE_PREVIEW_EVENT, syncSlidesFromLocalPreview);
    };
  }, []);

  // Load slides from generated output if available
  useEffect(() => {
    if (import.meta.env.DEV || isLocalPreviewHost()) return;

    const loadSlides = async () => {
      try {
        const response = await fetch('/slides.json', { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setSlidesData(data);
        }
      } catch {
        // Fallback to bundled data
      }
    };

    loadSlides();
  }, []);

  // Filter slides based on audience type. A demo's intro card becomes its own slide
  // (keeping the original slug) followed by the recording (slug + "-video"), so the
  // presenter can step forward and back between them.
  const filteredSlides = useMemo(() => {
    return filterSlidesByAudience(slidesData, audienceType).map((slide) => applyAudienceOverrides(slide, audienceType)).flatMap((slide) => {
      if (slide.type !== 'video' || !slide.intro || slide.intro.sideVideo) return [slide];
      const { intro, aliases, ...rest } = slide;
      return [
        { ...slide, id: `${slide.id}-intro`, introSlide: true },
        { ...rest, id: `${slide.id}-video`, slug: `${slide.slug}-video`, introTitle: intro.title }
      ];
    });
  }, [audienceType, slidesData]);

  const currentIndex = useMemo(() => {
    if (filteredSlides.length === 0) return -1;

    const matchedIndex = findSlideIndexByPermalink(filteredSlides, currentSlideRef);
    return matchedIndex >= 0 ? matchedIndex : 0;
  }, [currentSlideRef, filteredSlides]);

  const currentSlide = currentIndex >= 0 ? filteredSlides[currentIndex] : null;

  const nearbyVideoAssets = useMemo(() => {
    const nearbyIndexes = [currentIndex - 1, currentIndex + 1, currentIndex + 2]
      .filter((index) => index >= 0 && index < filteredSlides.length);

    return nearbyIndexes
      .map((index) => getSlideVideoInfo(filteredSlides[index]))
      .filter(Boolean)
      .filter((video, index, videos) => videos.findIndex((candidate) => candidate.src === video.src) === index);
  }, [currentIndex, filteredSlides]);

  // Keep the selected slide anchored to a visible slide in the filtered set.
  useEffect(() => {
    if (!validAudience) return;
    if (filteredSlides.length === 0) {
      if (currentSlideRef !== null) {
        setCurrentSlideRef(null);
      }
      return;
    }

    if (findSlideIndexByPermalink(filteredSlides, currentSlideRef) === -1) {
      setCurrentSlideRef(getSlidePermalinkValue(filteredSlides[0]));
    }
  }, [filteredSlides, currentSlideRef, validAudience]);

  useEffect(() => {
    nearbyVideoAssets.forEach(({ poster }) => {
      if (!poster) return;
      const image = new Image();
      image.src = poster;
    });
  }, [nearbyVideoAssets]);

  // Sync URL hash with current slide
  useEffect(() => {
    if (!validAudience) return;
    const newHash = buildSlideHash(currentSlide ? getSlidePermalinkValue(currentSlide) : null);

    if (window.location.hash !== newHash) {
      if (isPopstateNav.current) {
        // Canonicalize history-driven navigation without creating another entry.
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${newHash}`);
      } else {
        window.history.pushState(null, '', `${window.location.pathname}${window.location.search}${newHash}`);
      }
    }

    if (isPopstateNav.current) {
      isPopstateNav.current = false;
    }
  }, [currentSlide, currentSlideRef, validAudience]);

  // Handle browser back/forward and direct hash changes.
  useEffect(() => {
    const syncSlideFromLocation = () => {
      const nextSlideRef = getSlideRefFromHash();
      const nextIndex = findSlideIndexByPermalink(filteredSlides, nextSlideRef);
      const resolvedIndex = nextIndex >= 0 ? nextIndex : (filteredSlides.length > 0 ? 0 : -1);

      isPopstateNav.current = true;
      setDirection(resolvedIndex > currentIndex ? 1 : -1);
      setCurrentSlideRef(resolvedIndex >= 0 ? getSlidePermalinkValue(filteredSlides[resolvedIndex]) : null);
    };

    window.addEventListener('popstate', syncSlideFromLocation);
    window.addEventListener('hashchange', syncSlideFromLocation);

    return () => {
      window.removeEventListener('popstate', syncSlideFromLocation);
      window.removeEventListener('hashchange', syncSlideFromLocation);
    };
  }, [filteredSlides, currentIndex]);

  const nextSlide = useCallback(() => {
    if (filteredSlides.length === 0) return;
    // A demo's intro card holds the deck: the first "next" starts the recording instead.
    if (!window.dispatchEvent(new CustomEvent('deck-advance', { cancelable: true }))) return;

    setDirection(1);
    const nextIndex = currentIndex < filteredSlides.length - 1 ? currentIndex + 1 : 0;
    setCurrentSlideRef(getSlidePermalinkValue(filteredSlides[nextIndex]));
  }, [currentIndex, filteredSlides]);

  const prevSlide = useCallback(() => {
    if (filteredSlides.length === 0) return;

    setDirection(-1);
    const nextIndex = currentIndex > 0 ? currentIndex - 1 : filteredSlides.length - 1;
    setCurrentSlideRef(getSlidePermalinkValue(filteredSlides[nextIndex]));
  }, [currentIndex, filteredSlides]);

  const goToFirstSlide = useCallback(() => {
    if (filteredSlides.length > 0 && currentIndex > 0) {
      setDirection(-1);
      setCurrentSlideRef(getSlidePermalinkValue(filteredSlides[0]));
    }
  }, [currentIndex, filteredSlides]);

  const goToLastSlide = useCallback(() => {
    if (filteredSlides.length > 0 && currentIndex < filteredSlides.length - 1) {
      setDirection(1);
      setCurrentSlideRef(getSlidePermalinkValue(filteredSlides[filteredSlides.length - 1]));
    }
  }, [currentIndex, filteredSlides]);

  // Clicking an intro card starts its recording, i.e. moves to the next slide.
  useEffect(() => {
    const onRequestNext = () => nextSlide();
    window.addEventListener('deck-request-next', onRequestNext);
    return () => window.removeEventListener('deck-request-next', onRequestNext);
  }, [nextSlide]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) {
        return;
      }
      const activationKey = e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar';
      if (isTypingTarget(e.target) || (activationKey && isControlTarget(e.target))) return;

      // Presenter remotes: the "start slideshow" button sends F5 (or Shift+F5), which
      // would reload the page; use it to toggle full screen instead.
      if (e.key === 'F5') {
        e.preventDefault();
        if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
        else document.documentElement.requestFullscreen?.().catch(() => {});
        return;
      }
      // The blank-screen button sends "b" or "."; any key brings the slide back.
      if (blank) {
        e.preventDefault();
        setBlank(false);
        return;
      }
      if (BLANK_KEYS.has(e.key)) {
        e.preventDefault();
        setBlank(true);
        return;
      }

      if (NEXT_SLIDE_KEYS.has(e.key)) {
        e.preventDefault();
        nextSlide();
      } else if (PREVIOUS_SLIDE_KEYS.has(e.key)) {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToFirstSlide();
      } else if (e.key === 'End') {
        e.preventDefault();
        goToLastSlide();
      } else if (e.key === 't' || e.key === 'T') {
        window.dispatchEvent(new CustomEvent('toggle-transcription'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, goToFirstSlide, goToLastSlide, blank]);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };
  const progressValue = currentIndex >= 0 ? currentIndex + 1 : 0;
  const progressPercent = filteredSlides.length > 0 ? (progressValue / filteredSlides.length) * 100 : 0;

  // Guardrail: no audience param → don't render the deck.
  // Visiting the root URL should not display all slides unfiltered.
  if (!validAudience) {
    return (
      <div
        className="presentation-gate w-screen h-screen flex items-center justify-center overflow-hidden relative"
        aria-label="Presentation gate"
      >
        <div className="presentation-gate__rule" />
        <div className="max-w-[680px] px-10 text-center">
          <div className="tritonai-kicker mb-5">
            Presentation link required
          </div>
          <h1 className="presentation-gate__title">
            {audienceType ? 'This audience link is not recognized.' : 'Open your audience presentation link.'}
          </h1>
          <p className="presentation-gate__copy">
            {audienceType
              ? 'Check that you copied the complete link, or ask the presenter for an updated one.'
              : 'Use the complete link you were sent. It includes the audience tag for your presentation.'}
          </p>
          <div className="presentation-gate__tag">
            <span>tritongpt-deck.vercel.app/?audience=</span>
            <span className="font-bold text-ucsd-navy">YOUR-TAG</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="presentation-viewer w-screen h-screen flex flex-col overflow-hidden relative font-sans"
      role="application"
      aria-label="Presentation viewer"
      data-audience={validAudience}
      data-demo-only={currentSlide?.demoOnly || undefined}
      style={{ backgroundColor: currentSlide?.backgroundColor || (currentSlide?.dark ? '#1a1a1a' : '#F5F0E6') }}
    >
      <div aria-hidden="true" className="absolute w-0 h-0 overflow-hidden opacity-0 pointer-events-none">
        {nearbyVideoAssets.map(({ src, poster }) => (
          <video
            key={src}
            src={src}
            poster={poster || undefined}
            preload="metadata"
            muted
            playsInline
            tabIndex={-1}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="presentation-progress w-full z-50 shrink-0" role="progressbar" aria-valuenow={progressValue} aria-valuemin={0} aria-valuemax={Math.max(filteredSlides.length, 1)} aria-label="Presentation progress">
        <motion.div
          className="presentation-progress__value h-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Slide Content Area */}
      {blank && <div className="presentation-blank fixed inset-0 z-[200] bg-black" aria-hidden="true" onClick={() => setBlank(false)} />}
      <div className="presentation-stage flex-1 relative overflow-hidden">
        {currentSlide ? (
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);

                if (swipe < -swipeConfidenceThreshold) {
                  nextSlide();
                } else if (swipe > swipeConfidenceThreshold) {
                  prevSlide();
                }
              }}
              className="tritonai-slide-stage absolute w-full h-full"
              data-slide-layout={currentSlide.layout || currentSlide.type || 'default'}
              data-slide-slug={currentSlide.slug}
              data-slide-tone={currentSlide.dark ? 'dark' : 'light'}
              data-slide-variant={currentSlide.variant}
              data-mobile-reading={(currentSlide.mobileReading || ['solution-showcase', 'solution-showcase-video', 'data-dashboard'].includes(currentSlide.layout) || currentSlide.variant === 'harness-components-framework') || undefined}
            >
              <Slide slide={currentSlide} />
              {currentSlide.claimNote && !currentSlide.demoOnly && (
                <div
                  className="presentation-claim-note pointer-events-none absolute bottom-2 left-2 z-40 max-w-[72vw] rounded-lg border border-white/60 bg-white/88 px-2.5 py-1 text-[10.5px] font-semibold leading-tight text-slate-600 shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-24 sm:max-w-[30vw] sm:text-[11.5px]"
                  aria-label={`Claim context: ${currentSlide.claimNote}`}
                >
                  {currentSlide.claimNote}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-medium text-slate-500">
            No slides are available for this audience filter.
          </div>
        )}
      </div>

      {/* Navigation Controls - Fixed bottom bar on mobile, floating on desktop */}
        <nav className="presentation-nav z-50" aria-label="Slide navigation">
        <button
          onClick={prevSlide}
          className="presentation-nav__button p-2.5 sm:p-2 transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} aria-hidden="true" />
          <span className="presentation-nav__label">Previous</span>
        </button>

        <span className="presentation-nav__count text-sm font-semibold" aria-live="polite" aria-atomic="true">
          {progressValue} / {filteredSlides.length}
        </span>

        <button
          onClick={nextSlide}
          className="presentation-nav__button p-2.5 sm:p-2 transition-all"
          aria-label="Next slide"
        >
          <span className="presentation-nav__label">Next</span>
          <ChevronRight size={24} aria-hidden="true" />
        </button>
      </nav>

      <TranscriptionOverlay hideToggle={currentSlide?.demoOnly} />
    </div>
  );
};

export default Presentation;
