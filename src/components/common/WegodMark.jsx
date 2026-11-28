import React from "react";

export default function WegodMark({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WEGOD Mark"
    >
      <path
        d="M6 20C14 8 22 8 28 22C33 34 42 36 50 28C57 21 56 9 47 7C39 5 32 13 28 22C23 32 16 34 10 26"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <ellipse
        cx="45"
        cy="19"
        rx="6"
        ry="9"
        transform="rotate(14 45 19)"
        stroke="#D3954E"
        strokeWidth="2"
      />
      <path
        d="M41 16C44 15 47 16 49 18M40 20C43 19 47 20 49 22M42 24C44 23 46 24 48 25"
        stroke="#D3954E"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}