import React, { useEffect, useState } from "react";

export default function ScrollSilkSpine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-24 bottom-8 right-3 sm:right-5 w-[2px] pointer-events-none z-30 hidden md:block"
      aria-hidden="true"
    >
      <div className="w-full h-full bg-[#D0B98E]/25 rounded-full overflow-hidden">
        <div
          className="w-full bg-gradient-to-b from-[#737F51] via-[#D3954E] to-[#EDDEC2] transition-all duration-150"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <div
        className="w-2.5 h-3.5 -ml-[4px] rounded-full bg-[#D3954E] shadow-[0_0_10px_rgba(211,149,78,0.8)] transition-all duration-150"
        style={{
          position: "absolute",
          top: `calc(${progress * 100}% - 7px)`,
        }}
      />
    </div>
  );
}