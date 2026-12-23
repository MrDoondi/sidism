"use client";

import { useEffect, useRef } from "react";

const POINT_COUNT = 48;
const SETTLE_MS = 1800;
const MAX_SHIFT = 8;

type Point = {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
};

function seeded(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function buildPoints(width: number, height: number): Point[] {
  const random = seeded(17);
  const columns = 8;
  const rows = POINT_COUNT / columns;
  const points: Point[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const tx = ((column + 0.5) / columns) * width;
      const ty = ((row + 0.5) / rows) * height;
      points.push({
        sx: random() * width,
        sy: random() * height,
        tx,
        ty,
      });
    }
  }
  return points;
}

export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 639px)");
    let width = 0;
    let height = 0;
    let points: Point[] = [];
    let frame = 0;
    let started = 0;
    let visible = true;
    let shiftX = 0;
    let shiftY = 0;
    let targetX = 0;
    let targetY = 0;
    let settled = false;

    const animate = () => !reduced.matches && !narrow.matches;

    const draw = (progress: number) => {
      context.clearRect(0, 0, width, height);
      const eased = 1 - Math.pow(1 - progress, 3);
      context.fillStyle = "rgba(30, 64, 175, 0.28)";
      for (const point of points) {
        const x = point.sx + (point.tx - point.sx) * eased + shiftX;
        const y = point.sy + (point.ty - point.sy) * eased + shiftY;
        context.beginPath();
        context.arc(x, y, 1.4, 0, Math.PI * 2);
        context.fill();
      }
      if (progress > 0.65) {
        const alpha = ((progress - 0.65) / 0.35) * 0.08;
        context.strokeStyle = `rgba(30, 64, 175, ${alpha})`;
        context.lineWidth = 1;
        const columns = 8;
        for (let index = 0; index < points.length; index++) {
          const point = points[index];
          const x = point.tx + shiftX;
          const y = point.ty + shiftY;
          const right = index % columns !== columns - 1 ? points[index + 1] : undefined;
          const below = points[index + columns];
          if (right) {
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(right.tx + shiftX, right.ty + shiftY);
            context.stroke();
          }
          if (below) {
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(below.tx + shiftX, below.ty + shiftY);
            context.stroke();
          }
        }
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible) return;
      if (!started) started = now;
      const progress = Math.min(1, (now - started) / SETTLE_MS);
      shiftX += (targetX - shiftX) * 0.08;
      shiftY += (targetY - shiftY) * 0.08;
      draw(progress);
      const moving = Math.abs(targetX - shiftX) > 0.05 || Math.abs(targetY - shiftY) > 0.05;
      if (progress < 1 || moving) {
        frame = window.requestAnimationFrame(tick);
      } else {
        settled = true;
      }
    };

    const schedule = () => {
      if (!frame && visible && animate()) frame = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      points = buildPoints(width, height);
      if (!animate()) {
        shiftX = 0;
        shiftY = 0;
        draw(1);
        canvas.dataset.motion = "static";
        return;
      }
      canvas.dataset.motion = "animated";
      if (settled) draw(1);
      else schedule();
    };

    const onPointer = (event: PointerEvent) => {
      if (!animate()) return;
      const rect = canvas.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      targetX = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, nx * MAX_SHIFT * 2));
      targetY = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, ny * MAX_SHIFT * 2));
      schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (visible) {
        schedule();
      }
    });

    const onPreference = () => {
      started = 0;
      settled = false;
      resize();
    };

    resize();
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    reduced.addEventListener("change", onPreference);
    narrow.addEventListener("change", onPreference);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      reduced.removeEventListener("change", onPreference);
      narrow.removeEventListener("change", onPreference);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-field"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
