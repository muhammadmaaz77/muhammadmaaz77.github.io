import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, lx = mx, ly = my, rafId;
    const move = e => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = mx + 'px'; dotRef.current.style.top = my + 'px'; }
    };
    document.addEventListener('mousemove', move);

    const animate = () => {
      lx += (mx - lx) * 0.1;
      ly += (my - ly) * 0.1;
      if (ringRef.current) { ringRef.current.style.left = lx + 'px'; ringRef.current.style.top = ly + 'px'; }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const over = e => {
      const hit = e.target.closest('.sug,.qbtn,.pcard,.rcard,.logoloop__item,.back-btn,.pnav-btn');
      if (!ringRef.current) return;
      if (hit) {
        ringRef.current.style.transform = 'translate(-50%,-50%) scale(2)';
        ringRef.current.style.borderColor = 'rgba(196,144,85,0.45)';
      } else {
        ringRef.current.style.transform = 'translate(-50%,-50%) scale(1)';
        ringRef.current.style.borderColor = 'rgba(196,144,85,0.25)';
      }
    };
    document.addEventListener('mouseover', over);

    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div id="cur" ref={dotRef}></div>
      <div id="cur-r" ref={ringRef}></div>
    </>
  );
}
