import { useCallback, useEffect, useMemo, useRef, useState, memo } from 'react';
import './LogoLoop.css';

const SMOOTH_TAU  = 0.25;
const MIN_COPIES  = 2;
const COPY_EXTRA  = 2;

// ── Hook: watches container/sequence resize ──────────────────────────────────
function useResizeObserver(callback, refs) {
  useEffect(() => {
    const observers = refs.map(ref => {
      if (!ref.current) return null;
      if (!window.ResizeObserver) return null;
      const obs = new ResizeObserver(callback);
      obs.observe(ref.current);
      return obs;
    });
    callback();
    return () => observers.forEach(o => o?.disconnect());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [callback]);
}

// ── Hook: smooth scrolling animation loop ────────────────────────────────────
function useAnimationLoop(trackRef, velocity, seqWidth) {
  const rafRef       = useRef(null);
  const tsRef        = useRef(null);
  const offsetRef    = useRef(0);
  const velocityRef  = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || seqWidth <= 0) return;

    // Clamp existing offset into [0, seqWidth)
    offsetRef.current = ((offsetRef.current % seqWidth) + seqWidth) % seqWidth;
    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;

    const animate = ts => {
      if (tsRef.current === null) tsRef.current = ts;
      const dt  = Math.max(0, ts - tsRef.current) / 1000;
      tsRef.current = ts;

      const ease = 1 - Math.exp(-dt / SMOOTH_TAU);
      velocityRef.current += (velocity - velocityRef.current) * ease;

      let next = ((offsetRef.current + velocityRef.current * dt) % seqWidth + seqWidth) % seqWidth;
      offsetRef.current = next;
      track.style.transform = `translate3d(${-next}px, 0, 0)`;

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      tsRef.current  = null;
    };
  }, [velocity, seqWidth, trackRef]);
}

/**
 * LogoLoop — horizontal infinite-scroll marquee.
 * Props used by this project:
 *   logos        {Array<{node: ReactNode, title: string}>}
 *   speed        {number}  px/s, positive = left
 *   logoHeight   {number}  font-size of each item
 *   gap          {number}  px gap between items
 *   fadeOut      {boolean} fade edges
 *   fadeOutColor {string}  color for fade gradient
 *   ariaLabel    {string}
 */
const LogoLoop = memo(({ logos, speed = 120, logoHeight = 28, gap = 32, fadeOut = false, fadeOutColor, ariaLabel = 'Tech stack' }) => {
  const containerRef = useRef(null);
  const trackRef     = useRef(null);
  const seqRef       = useRef(null);

  const [seqWidth,  setSeqWidth]  = useState(0);
  const [copyCount, setCopyCount] = useState(MIN_COPIES);

  // Positive speed → left direction
  const targetVelocity = Math.abs(speed);

  const updateDimensions = useCallback(() => {
    const contW = containerRef.current?.clientWidth ?? 0;
    const seqW  = seqRef.current?.getBoundingClientRect()?.width ?? 0;
    if (seqW > 0) {
      setSeqWidth(Math.ceil(seqW));
      setCopyCount(Math.max(MIN_COPIES, Math.ceil(contW / seqW) + COPY_EXTRA));
    }
  }, []);

  useResizeObserver(updateDimensions, [containerRef, seqRef]);
  useAnimationLoop(trackRef, targetVelocity, seqWidth);

  const cssVars = useMemo(() => ({
    '--logoloop-gap': `${gap}px`,
    '--logoloop-logoHeight': `${logoHeight}px`,
    ...(fadeOutColor && { '--logoloop-fadeColor': fadeOutColor })
  }), [gap, logoHeight, fadeOutColor]);

  const rootClass = `logoloop logoloop--horizontal${fadeOut ? ' logoloop--fade' : ''}`;

  return (
    <div ref={containerRef} className={rootClass} style={{ width: '100%', ...cssVars }} role="region" aria-label={ariaLabel}>
      <div className="logoloop__track" ref={trackRef}>
        {Array.from({ length: copyCount }, (_, ci) => (
          <ul className="logoloop__list" key={ci} role="list" aria-hidden={ci > 0} ref={ci === 0 ? seqRef : undefined}>
            {logos.map((item, ii) => (
              <li className="logoloop__item" key={`${ci}-${ii}`} role="listitem">
                <span className="logoloop__node" title={item.title}>{item.node}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
});

LogoLoop.displayName = 'LogoLoop';
export default LogoLoop;
