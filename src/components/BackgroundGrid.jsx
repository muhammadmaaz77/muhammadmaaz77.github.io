import { useEffect, useRef } from 'react';

// ── Icosahedron geometry constants ───────────────────────────────────────────
const PHI = 1.618;
const VERTS = [
  [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
  [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
  [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1]
];
const EDGES = [
  [0,1],[0,4],[0,5],[0,8],[0,9],[1,6],[1,7],[1,8],[1,9],[2,3],
  [2,4],[2,5],[2,10],[2,11],[3,6],[3,7],[3,10],[3,11],[4,5],[4,8],
  [4,10],[5,9],[5,11],[6,7],[6,8],[6,10],[7,9],[7,11],[8,10],[9,11]
];

// ── Transformation helpers ────────────────────────────────────────────────────
const rotY = ([x, y, z], a) => [x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a)];
const rotX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const project = ([x, y, z]) => { const d = z + 4.5; return [x * 4.5 / d, y * 4.5 / d, z]; };

/**
 * IcosahedronRenderer — draws the rotating wireframe + perspective grid
 * on a 2D canvas. Encapsulated as a class so the useEffect stays clean.
 */
class IcosahedronRenderer {
  constructor(canvas) {
    this.cv  = canvas;
    this.ctx = canvas.getContext('2d');
    this.rot = 0;
    this.raf = null;
  }

  resize() {
    this.cv.width  = this.cv.offsetWidth;
    this.cv.height = this.cv.offsetHeight;
  }

  /** Draws the perspective floor grid emanating from a vanishing point */
  drawGrid(W, H) {
    const { ctx } = this;
    const vx = W * 0.5, vy = H * 0.53;
    ctx.lineWidth    = 0.5;
    ctx.strokeStyle  = 'rgba(196,144,85,0.04)';

    // Floor lines — downward
    for (let i = 0; i <= 26; i++) {
      const x = (i / 26) * W;
      ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(x, H); ctx.stroke();
    }
    // Horizontal grid rows
    for (let i = 0; i < 20; i++) {
      const t = i / 20;
      const y = vy + (H - vy) * Math.pow(t, 2.4);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // Ceiling lines — upward (dimmer)
    ctx.strokeStyle = 'rgba(196,144,85,0.018)';
    for (let i = 0; i <= 22; i++) {
      const x = (i / 22) * W;
      ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(x, 0); ctx.stroke();
    }
  }

  /** Draws the rotating icosahedron wireframe */
  drawIcosahedron(W, H) {
    const { ctx } = this;
    const cx = W * 0.79, cy = H * 0.26, sc = H * 0.13;
    this.rot += 0.005;

    const pts = VERTS.map(v => project(rotX(rotY(v, this.rot), this.rot * 0.38)));
    EDGES.forEach(([a, b]) => {
      const alpha = Math.max(0.02, Math.min(0.1, ((pts[a][2] + 3.5) + (pts[b][2] + 3.5)) / 14));
      ctx.strokeStyle = `rgba(196,144,85,${alpha})`;
      ctx.lineWidth   = 0.6;
      ctx.beginPath();
      ctx.moveTo(cx + pts[a][0] * sc, cy + pts[a][1] * sc);
      ctx.lineTo(cx + pts[b][0] * sc, cy + pts[b][1] * sc);
      ctx.stroke();
    });
  }

  draw() {
    this.resize();
    const { ctx, cv } = this;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    this.drawGrid(W, H);
    this.drawIcosahedron(W, H);
    this.raf = requestAnimationFrame(() => this.draw());
  }

  start() { this.raf = requestAnimationFrame(() => this.draw()); }
  stop()  { cancelAnimationFrame(this.raf); }
}

export default function BackgroundGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const renderer = new IcosahedronRenderer(canvasRef.current);
    renderer.start();
    return () => renderer.stop();
  }, []);

  return <canvas id="bg" ref={canvasRef} />;
}
