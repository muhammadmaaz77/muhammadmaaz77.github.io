import { useEffect, useRef, useState } from 'react';

/**
 * CursorDot — a small gold dot that:
 *  • always follows the mouse
 *  • pulses + scales up on click
 *  • glows brighter when hovering interactive elements
 */
export default function CursorDot() {
  const dotRef = useRef(null);
  const [clicking, setClicking] = useState(false);
  const [onTarget, setOnTarget] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    const HIT = '.sug,.qbtn,.pcard,.rcard,.logoloop__item,.back-btn,.pnav-btn,button,a,[role="button"]';

    const onMove = e => {
      dot.style.left = e.clientX + 'px';
      dot.style.top  = e.clientY + 'px';
      setOnTarget(!!e.target.closest(HIT));
    };

    const onDown = () => setClicking(true);
    const onUp   = () => setClicking(false);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup',   onUp);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup',   onUp);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      id="cdot"
      className={[
        onTarget  ? 'cdot--hover'   : '',
        clicking  ? 'cdot--click'   : ''
      ].join(' ')}
    />
  );
}
