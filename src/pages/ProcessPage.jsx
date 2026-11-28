import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROCESS_STAGES } from "../data/processStages";

const STAGE_IMAGES = [
  "https://i.pinimg.com/736x/0b/01/c8/0b01c8fcc1046e1ffb303f6186297a2d.jpg",
  "https://i.pinimg.com/736x/42/57/02/425702c4dc9cb8eca0ff5e7babb15202.jpg",
  "https://i.pinimg.com/736x/20/82/0f/20820fbb25f04b0dd6fb4280598b4a48.jpg",
  "https://i.pinimg.com/736x/77/77/93/77779319d09bd31e441b8a1c5a585ec7.jpg",
  "https://i.pinimg.com/736x/cd/8c/58/cd8c587ef6fe482508efa3d719b1e18a.jpg",
  "https://i.pinimg.com/736x/54/a3/f6/54a3f6b754ac5e77cb3f7647224d6b84.jpg",
];

function AnimatedStageRow({ stage, idx, imageSrc, isAr }) {
  const rowRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isEven = idx % 2 === 0;

  return (
    <div
      ref={rowRef}
      style={{ transitionDelay: `${Math.min(idx * 90, 360)}ms` }}
      className={`relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Center Gold Node */}
      <span
        aria-hidden="true"
        className={`hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#D3954E] ring-4 ring-[#F8F3E9] dark:ring-[#11150C] transition-transform duration-500 ${
          isVisible ? "scale-100" : "scale-0"
        }`}
      />

      {/* Visual Circle */}
      <div
        className={`md:col-span-5 flex justify-center transition-all duration-700 ease-out ${
          isEven ? "md:order-1" : "md:order-3"
        } ${
          isVisible
            ? "opacity-100 translate-x-0"
            : isEven
            ? "opacity-0 -translate-x-6"
            : "opacity-0 translate-x-6"
        }`}
      >
        <div className="group w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[#D0B98E]/60 dark:border-[#D3954E]/40 hover:border-[#D3954E] shadow-lg hover:shadow-xl transition-all duration-500 bg-[#EDDEC2]/40">
          <img
            src={imageSrc}
            alt={isAr ? stage.titleAr : stage.titleEn}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>
      </div>

      <div className="hidden md:block md:col-span-2 md:order-2" />

      {/* Text Content */}
      <div
        className={`md:col-span-5 text-center transition-all duration-700 ease-out delay-100 ${
          isEven
            ? "md:order-3 md:text-start"
            : "md:order-1 md:text-end"
        } ${
          isVisible
            ? "opacity-100 translate-x-0"
            : isEven
            ? "opacity-0 translate-x-6"
            : "opacity-0 -translate-x-6"
        }`}
      >
        <span className="inline-block text-xs font-bold tracking-[0.25em] text-[#D3954E]">
          0{idx + 1}
        </span>
        <h2 className="text-2xl font-editorial font-semibold mt-1 text-[#404B2C] dark:text-[#F8F3E9]">
          {isAr ? stage.titleAr : stage.titleEn}
        </h2>
        <p className="text-sm text-[#404B2C]/75 dark:text-[#EDDEC2]/75 mt-2 leading-relaxed">
          {isAr ? stage.descAr : stage.descEn}
        </p>
      </div>
    </div>
  );
}

export default function ProcessPage() {
  const { isAr } = useLanguage();
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHeaderVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div
        className={`text-center max-w-2xl mx-auto mb-16 space-y-2 transition-all duration-700 ease-out ${
          headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#D3954E]">
          {isAr ? "رحلة الحرير" : "OUR STORY & SILK PROCESS"}
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-normal leading-[1.3] text-[#404B2C] dark:text-[#F8F3E9]">
          {isAr ? "من الشرنقة إلى جمالك" : "Our Story & Silk Process"}
        </h1>
      </div>

      {/* Vertical Alternating Timeline */}
      <div className="relative">
        {/* Center Vertical Thread */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#D3954E]/20 via-[#D3954E] to-[#D3954E]/20"
        />

        <div className="space-y-14">
          {PROCESS_STAGES.map((stage, idx) => (
            <AnimatedStageRow
              key={stage.id || idx}
              stage={stage}
              idx={idx}
              imageSrc={STAGE_IMAGES[idx % STAGE_IMAGES.length]}
              isAr={isAr}
            />
          ))}
        </div>
      </div>
    </section>
  );
}