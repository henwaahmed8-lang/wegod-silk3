import React, { useEffect, useRef } from "react";
import { useCart } from "../../context/CartContext";

function SingleCocoonFlight({ flight, onComplete }) {
  const cocoonRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const duration = 1350;
    const startTime = performance.now();
    const { startX, startY, endX, endY } = flight;

    const cpX = (startX + endX) / 2 + (startX < endX ? -60 : 60);
    const cpY = Math.min(startY, endY) - 160;

    const trailPoints = [];
    let rafId = 0;

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (now) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const t = easeInOutCubic(rawT);

      const inv = 1 - t;
      const x = inv * inv * startX + 2 * inv * t * cpX + t * t * endX;
      const y = inv * inv * startY + 2 * inv * t * cpY + t * t * endY;

      const scale = 1 - 0.55 * t + Math.sin(t * Math.PI) * 0.25;
      const rotate = t * 320;
      const opacity = rawT > 0.88 ? (1 - rawT) / 0.12 : 1;

      if (cocoonRef.current) {
        cocoonRef.current.style.transform = `translate3d(${x - 18}px, ${
          y - 24
        }px, 0) scale(${scale}) rotate(${rotate}deg)`;
        cocoonRef.current.style.opacity = String(opacity);
      }

      trailPoints.push({ x, y });
      if (trailPoints.length > 26) trailPoints.shift();

      if (trailRef.current && trailPoints.length > 1) {
        const d = trailPoints
          .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
          .join(" ");
        trailRef.current.setAttribute("d", d);
        trailRef.current.style.opacity = String(opacity * 0.75);
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        onComplete(flight.id);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [flight, onComplete]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <svg className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id={`silk-trail-${flight.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D3954E" stopOpacity="0" />
            <stop offset="60%" stopColor="#EDDEC2" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#D3954E" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          ref={trailRef}
          fill="none"
          stroke={`url(#silk-trail-${flight.id})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div
        ref={cocoonRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ width: 36, height: 48 }}
      >
        <svg viewBox="0 0 36 48" className="w-full h-full drop-shadow-[0_6px_14px_rgba(211,149,78,0.55)]">
          <defs>
            <radialGradient id={`cocoon-g-${flight.id}`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFDF9" />
              <stop offset="55%" stopColor="#EDDEC2" />
              <stop offset="100%" stopColor="#D3954E" />
            </radialGradient>
          </defs>
          <ellipse
            cx="18"
            cy="24"
            rx="13"
            ry="19"
            fill={`url(#cocoon-g-${flight.id})`}
            stroke="#404B2C"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <path
            d="M8 18 Q18 13 28 18 M7 25 Q18 20 29 25 M9 32 Q18 28 27 32"
            fill="none"
            stroke="#737F51"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}

export default function JumpingCocoon() {
  const { flyingCocoons, handleCocoonComplete } = useCart();

  if (!flyingCocoons.length) return null;

  return (
    <>
      {flyingCocoons.map((flight) => (
        <SingleCocoonFlight
          key={flight.id}
          flight={flight}
          onComplete={handleCocoonComplete}
        />
      ))}
    </>
  );
}