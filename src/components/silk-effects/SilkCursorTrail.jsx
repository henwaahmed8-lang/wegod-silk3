import React, { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

export default function SilkCursorTrail() {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const points = Array.from({ length: 20 }, () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    }));

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let active = false;

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      if (!active) {
        points.forEach((p) => {
          p.x = e.clientX;
          p.y = e.clientY;
        });
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      active = true;
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    let rafId = 0;
    const draw = () => {
      rafId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!active) return;

      points[0].x += (mouse.x - points[0].x) * 0.32;
      points[0].y += (mouse.y - points[0].y) * 0.32;

      for (let i = 1; i < points.length; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * 0.35;
        points[i].y += (points[i - 1].y - points[i].y) * 0.35;
      }

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }

      const last = points[points.length - 1];
      const grad = ctx.createLinearGradient(
        points[0].x,
        points[0].y,
        last.x,
        last.y
      );
      grad.addColorStop(0, isDark ? "rgba(211, 149, 78, 0.9)" : "rgba(64, 75, 44, 0.75)");
      grad.addColorStop(0.5, "rgba(211, 149, 78, 0.5)");
      grad.addColorStop(1, "rgba(211, 149, 78, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.stroke();
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      style={{ zIndex: 9999 }}
      className="fixed inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}