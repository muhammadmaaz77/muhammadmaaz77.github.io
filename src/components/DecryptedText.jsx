import { useEffect, useState, useRef, useMemo, useCallback } from 'react';
import { motion } from 'motion/react';

// Inline styles — kept as object to avoid extra CSS file
const styles = {
  wrapper: { display: 'inline-block', whiteSpace: 'pre-wrap' },
  srOnly: {
    position: 'absolute', width: '1px', height: '1px',
    padding: 0, margin: '-1px', overflow: 'hidden',
    clip: 'rect(0,0,0,0)', border: 0
  }
};

/**
 * DecryptedText
 * Animates text with a "decryption" scramble effect.
 * Supports animateOn: 'view' | 'hover'
 * Supports revealDirection: 'start' | 'end' | 'center'
 */
export default function DecryptedText({
  text,
  speed = 50,
  maxIterations = 10,
  sequential = false,
  revealDirection = 'start',
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+',
  className = '',
  parentClassName = '',
  animateOn = 'hover',
  ...props
}) {
  const [displayText, setDisplayText]     = useState(text);
  const [isAnimating, setIsAnimating]     = useState(false);
  const [revealedIndices, setRevealedIndices] = useState(new Set());
  const [hasAnimated, setHasAnimated]     = useState(false);
  const [isDecrypted, setIsDecrypted]     = useState(true);

  const containerRef  = useRef(null);
  const intervalRef   = useRef(null);

  // ── Character pool ───────────────────────────────────────────────────────
  const availableChars = useMemo(() => characters.split(''), [characters]);

  // ── Helpers ──────────────────────────────────────────────────────────────
  const shuffleText = useCallback((orig, revealed) =>
    orig.split('').map((ch, i) => {
      if (ch === ' ') return ' ';
      if (revealed.has(i)) return orig[i];
      return availableChars[Math.floor(Math.random() * availableChars.length)];
    }).join(''),
  [availableChars]);

  /** Returns the next index to reveal based on direction */
  const getNextIndex = useCallback((revealed) => {
    const len = text.length;
    switch (revealDirection) {
      case 'end':    return len - 1 - revealed.size;
      case 'center': {
        const mid = Math.floor(len / 2);
        const off = Math.floor(revealed.size / 2);
        const idx = revealed.size % 2 === 0 ? mid + off : mid - off - 1;
        if (idx >= 0 && idx < len && !revealed.has(idx)) return idx;
        for (let i = 0; i < len; i++) if (!revealed.has(i)) return i;
        return 0;
      }
      default:       return revealed.size; // 'start'
    }
  }, [text.length, revealDirection]);

  // ── Trigger forward decrypt ───────────────────────────────────────────────
  const triggerDecrypt = useCallback(() => {
    setRevealedIndices(new Set());
    setIsAnimating(true);
  }, []);

  // ── Animation loop ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isAnimating) return;
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      setRevealedIndices(prev => {
        if (sequential) {
          if (prev.size < text.length) {
            const next = new Set(prev);
            next.add(getNextIndex(prev));
            setDisplayText(shuffleText(text, next));
            return next;
          } else {
            clearInterval(intervalRef.current);
            setIsAnimating(false);
            setIsDecrypted(true);
            return prev;
          }
        } else {
          // Non-sequential: scramble for maxIterations ticks then reveal
          setDisplayText(shuffleText(text, prev));
          iteration++;
          if (iteration >= maxIterations) {
            clearInterval(intervalRef.current);
            setIsAnimating(false);
            setDisplayText(text);
            setIsDecrypted(true);
          }
          return prev;
        }
      });
    }, speed);

    return () => clearInterval(intervalRef.current);
  }, [isAnimating, text, speed, maxIterations, sequential, shuffleText, getNextIndex]);

  // ── View observer (animateOn="view") ─────────────────────────────────────
  useEffect(() => {
    if (animateOn !== 'view') return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !hasAnimated) {
          triggerDecrypt();
          setHasAnimated(true);
        }
      });
    }, { threshold: 0.1 });
    const el = containerRef.current;
    if (el) observer.observe(el);
    return () => el && observer.unobserve(el);
  }, [animateOn, hasAnimated, triggerDecrypt]);

  // ── Sync text prop changes ────────────────────────────────────────────────
  useEffect(() => {
    setDisplayText(text);
    setIsDecrypted(true);
    setRevealedIndices(new Set());
  }, [text]);

  // ── Hover handlers (animateOn="hover") ───────────────────────────────────
  const animateProps = animateOn === 'hover' ? {
    onMouseEnter: () => {
      if (isAnimating) return;
      setRevealedIndices(new Set());
      setIsDecrypted(false);
      setIsAnimating(true);
    },
    onMouseLeave: () => {
      clearInterval(intervalRef.current);
      setIsAnimating(false);
      setRevealedIndices(new Set());
      setDisplayText(text);
      setIsDecrypted(true);
    }
  } : {};

  return (
    <motion.span className={parentClassName} ref={containerRef} style={styles.wrapper} {...animateProps} {...props}>
      <span style={styles.srOnly}>{displayText}</span>
      <span aria-hidden="true">
        {displayText.split('').map((char, i) => (
          <span key={i} className={revealedIndices.has(i) || (!isAnimating && isDecrypted) ? className : ''}>
            {char}
          </span>
        ))}
      </span>
    </motion.span>
  );
}
