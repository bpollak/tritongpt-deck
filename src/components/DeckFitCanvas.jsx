import { useLayoutEffect, useRef, useState } from 'react';
import './DeckFitCanvas.css';

// Renders a slide on a logical canvas 900px tall and scales it uniformly to the
// stage, so the composition is the same on a projector, a laptop, a short browser
// window, or a phone. Children size themselves against the canvas, not the
// window: the canvas is a size container, so `cqw`/`cqh` units resolve to it.
//
// The canvas follows the stage's shape between 16:10 and ultrawide, so the slide
// fills the screen at every common presentation size. Outside that range (a phone
// held upright, a very tall pane) it keeps the nearest supported shape and
// centres the slide on the slide's own background.
export const DECK_CANVAS_HEIGHT = 900;
const MIN_ASPECT = 1.55;
const MAX_ASPECT = 2.3;

const measureCanvas = (frameWidth, frameHeight) => {
  const aspect = Math.min(Math.max(frameWidth / frameHeight, MIN_ASPECT), MAX_ASPECT);
  const height = DECK_CANVAS_HEIGHT;
  const width = Math.round(height * aspect);
  const scale = Math.min(frameWidth / width, frameHeight / height);
  return {
    width,
    height,
    scale,
    left: (frameWidth - width * scale) / 2,
    top: (frameHeight - height * scale) / 2
  };
};

export default function DeckFitCanvas({ children, background, className = '' }) {
  const frame = useRef(null);
  const [fit, setFit] = useState(null);

  useLayoutEffect(() => {
    const node = frame.current;
    const measure = () => {
      // Layout size, not getBoundingClientRect: an ancestor may apply CSS zoom.
      const frameWidth = node.offsetWidth;
      const frameHeight = node.offsetHeight;
      if (!frameWidth || !frameHeight) return;
      const next = measureCanvas(frameWidth, frameHeight);
      setFit((previous) => (
        previous
        && previous.width === next.width
        && Math.abs(previous.scale - next.scale) < 0.0005
        && Math.abs(previous.left - next.left) < 0.5
        && Math.abs(previous.top - next.top) < 0.5
          ? previous
          : next
      ));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className={`deck-fit-canvas ${className}`} style={{ background }}>
      {fit && (
        <div
          className="deck-fit-canvas__content"
          data-deck-canvas-scale={fit.scale.toFixed(3)}
          style={{
            width: fit.width,
            height: fit.height,
            transform: `translate(${fit.left}px, ${fit.top}px) scale(${fit.scale})`
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
