import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { STORY_CHAPTERS } from "../data/storyChapters";

function AnimatedChapter({ ch, idx, isAr }) {
  const chapterRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = chapterRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fromLeft = idx % 2 === 0;

  return (
    <div
      ref={chapterRef}
      style={{ transitionDelay: `${Math.min(idx * 120, 480)}ms` }}
      className={`group relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center p-5 sm:p-7 rounded-[2rem] bg-[#EDDEC2]/30 dark:bg-[#141A0F] border border-[#D0B98E]/35 dark:border-[#D3954E]/20 hover:border-[#D3954E] shadow-sm hover:shadow-xl hover:shadow-[#404B2C]/15 dark:hover:shadow-black/50 transition-all duration-700 ease-out ${
        visible
          ? "opacity-100 translate-x-0 translate-y-0 scale-100"
          : `opacity-0 translate-y-9 scale-[0.97] ${
              fromLeft ? "-translate-x-8" : "translate-x-8"
            }`
      } ${fromLeft ? "hover:translate-x-1.5" : "hover:-translate-x-1.5"}`}
    >
      {/* لمعة حريرية متحركة عند الـ Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-[#D3954E]/15 to-transparent"
      />

      {/* شريط ذهبي جانبي يتوهج عند المرور */}
      <span
        aria-hidden="true"
        className="absolute top-5 bottom-5 start-0 w-1 rounded-full bg-[#D3954E]/35 group-hover:bg-[#D3954E] transition-all duration-300"
      />

      <div className="relative md:col-span-2 text-2xl sm:text-4xl font-serif text-[#D3954E]/75 group-hover:text-[#D3954E] group-hover:scale-110 group-hover:-translate-y-0.5 transition-all duration-500">
        0{idx + 1}
      </div>

      <div className="relative md:col-span-10 space-y-1.5">
        <h2 className="text-lg sm:text-xl font-serif text-[#2D351E] dark:text-[#F3EAD8] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-300">
          {isAr ? ch.titleAr : ch.titleEn}
        </h2>
        <p className="text-xs sm:text-sm text-[#404B2C]/80 dark:text-[#EDDEC2]/75 leading-relaxed">
          {isAr ? ch.bodyAr || ch.descAr : ch.bodyEn || ch.descEn}
        </p>
      </div>
    </div>
  );
}

export default function StoryPage() {
  const { isAr } = useLanguage();
  const [heroVisible, setHeroVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHeroVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const totalScrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollable > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (scrollTop / totalScrollable) * 100))
        );
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12 sm:space-y-14">
      {/* شريط تقدم قراءة القصة */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none bg-transparent"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#404B2C] via-[#D3954E] to-[#C98E4B] transition-all duration-150"
        />
      </div>

      {/* مقدمة القصة */}
      <div
        className={`text-center max-w-2xl mx-auto space-y-2.5 transition-all duration-800 ease-out ${
          heroVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-7 scale-[0.98]"
        }`}
      >
        <p className="inline-block text-[11px] uppercase tracking-[0.28em] font-bold text-[#D3954E] animate-pulse">
          {isAr ? "قصة وجود" : "The Origin of WEGOD"}
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light leading-[1.3] text-[#2D351E] dark:text-[#F3EAD8]">
          {isAr
            ? "من حلم زراعي لإحياء الحرير المصري إلى علامة عناية طبيعية"
            : "From Reviving Egyptian Sericulture to Pure Natural Beauty"}
        </h1>
        <p className="text-xs sm:text-sm text-[#404B2C]/80 dark:text-[#EDDEC2]/75 leading-relaxed">
          {isAr
            ? "أسست المهندسة الزراعية شيماء عبد الخالق شركة وجود للتنمية المستدامة بعد تدريبات متخصصة بمركز البحوث وإنتاج الحرير بالقاهرة، بفريق يضم 98% من السيدات."
            : "Founded by Agricultural Engineer Shaimaa Abdel Khalek in collaboration with the Cairo Silk Research Center, built by a 98% women-led team."}
        </p>
      </div>

      {/* فصول القصة المتحركة */}
      <div className="space-y-8 sm:space-y-10">
        {STORY_CHAPTERS.map((ch, idx) => (
          <AnimatedChapter
            key={ch.id || idx}
            ch={ch}
            idx={idx}
            isAr={isAr}
          />
        ))}
      </div>

      {/* زر استكشاف المنتجات */}
      <div className="text-center">
        <Link
          to="/shop"
          className="inline-block px-7 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] text-[#EDDEC2] dark:bg-[#D3954E] dark:text-[#1B2214] hover:scale-105 hover:shadow-lg hover:shadow-[#D3954E]/25 active:scale-95 transition-all duration-300"
        >
          {isAr ? "استكشف المنتجات" : "Explore the Collection"}
        </Link>
      </div>
    </section>
  );
}