import { useEffect, useRef } from "react";

const { cos, sin, PI } = Math;
const TAU = 2 * PI;

// A continuously twisted ribbon. Adjacent paths share a centerline but
// sit at different distances across the rotating cross-section.
function draw(ctx, size, time, scroll, pointer, entrance) {
  const paths = 76;
  const steps = 210;
  const u = time * 0.245;
  const tilt = 0.95 + 0.2 * sin(u) + pointer.y * 0.24 + scroll * 0.6;
  const angle = -0.55 + 0.24 * sin(u * 0.72) + pointer.x * 0.3 - scroll * 1.7;
  const ct = cos(tilt),
    st = sin(tilt),
    ca = cos(angle),
    sa = sin(angle);
  let left = Infinity,
    right = -Infinity,
    top = Infinity,
    bottom = -Infinity;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.strokeStyle = "#1139ff";
  ctx.lineWidth = Math.max(0.78, size * 0.0021);
  ctx.lineJoin = "round";
  const frames = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i * TAU) / steps;
    const twist = 2 * t + u * 0.9 + 0.35 * sin(t * 3 + u) + scroll * 2.1;
    const radius = 1 + 0.12 * sin(3 * t + u);
    const depth = 0.57 * sin(t * 2 + u * 0.6);
    const width = 0.57 + 0.13 * cos(2 * t - u);
    const cx = cos(t),
      sy = sin(t);
    const x = cx * radius,
      y = sy * radius * ct - depth * st;
    const dx = width * cos(twist) * cx,
      dy = width * (cos(twist) * sy * ct - sin(twist) * st);
    const px = ca * x - sa * y,
      py = sa * x + ca * y,
      vx = ca * dx - sa * dy,
      vy = sa * dx + ca * dy;
    frames.push({ px, py, vx, vy });
    left = Math.min(left, px - Math.abs(vx));
    right = Math.max(right, px + Math.abs(vx));
    top = Math.min(top, py - Math.abs(vy));
    bottom = Math.max(bottom, py + Math.abs(vy));
  }
  // Fit both ribbon edges at every orientation so they never touch the name.
  const scale = (size * 0.92) / Math.max(right - left, bottom - top);
  const centerX = (left + right) / 2,
    centerY = (top + bottom) / 2;
  for (let j = 0; j < paths; j++) {
    const f = j / (paths - 1);
    const k = 2 * f - 1;
    const growth = Math.min(1, Math.max(0, (entrance - f * 0.26) / 0.74));
    const remaining = (1 - growth) ** 3;
    const spread = (1 - remaining * 0.93) * scale;
    ctx.globalAlpha = (0.96 - 0.17 * f) * Math.min(1, growth * 4);
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const { px, py, vx, vy } = frames[i];
      const x = px + k * vx - centerX,
        y = py + k * vy - centerY;
      ctx.lineTo(spread * (x - y * remaining), spread * (y + x * remaining));
    }
    ctx.stroke();
  }
  ctx.restore();
}

export default function Ribbon() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = canvas.clientWidth,
      raf,
      start,
      last = 0,
      time = 0,
      visible = true;
    const target = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    function update(now) {
      raf = null;
      if (!visible || document.hidden) return;
      if (!reduced.matches) raf = requestAnimationFrame(update);
      if (now - last < 1000 / 60 - 1 && !reduced.matches) return;
      start ??= now;
      time += Math.min(50, now - last) * 0.001;
      last = now;
      pointer.x += (target.x - pointer.x) * 0.045;
      pointer.y += (target.y - pointer.y) * 0.045;
      if (reduced.matches) draw(ctx, width, 0, 0, { x: 0, y: 0 }, 1);
      else draw(ctx, width, time, window.scrollY / innerHeight, pointer, (now - start) / 1450);
    }
    function wake() {
      if (!raf) raf = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.height = Math.round(width * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wake();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    function aim(e) {
      target.x = (e.clientX / innerWidth) * 2 - 1;
      target.y = (e.clientY / innerHeight) * 2 - 1;
    }
    resize.observe(canvas);
    observer.observe(canvas);
    window.addEventListener("pointermove", aim);
    reduced.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", aim);
      reduced.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);
  return <canvas className="ribbon" ref={ref} aria-hidden="true" />;
}
