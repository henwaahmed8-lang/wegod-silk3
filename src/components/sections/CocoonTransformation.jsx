import React, { useEffect, useRef, useState } from "react";
import { PRODUCTS } from "../../data/products";
import { useLanguage } from "../../context/LanguageContext";

const STAGE_LABELS = [
  { ar: "المرحلة 0 · الشرنقة الساكنة", en: "Stage 0 · Dormant Cocoon" },
  { ar: "المرحلة 1 · يقظة الشرنقة", en: "Stage 1 · Cocoon Awakening" },
  { ar: "المرحلة 2 · إرخاء ألياف الحرير", en: "Stage 2 · Loosening Silk Fibers" },
  { ar: "المرحلة 3 · فك الخيوط الذهبية", en: "Stage 3 · Unwinding Golden Threads" },
  { ar: "المرحلة 4 · اتساع معمار الحرير", en: "Stage 4 · Expanding Silk Architecture" },
  { ar: "المرحلة 5 · كشف المجموعة", en: "Stage 5 · Collection Revealed" },
];

const STEPS = [
  { num: 1, ar: "01 · دوران", en: "01 · Rotate" },
  { num: 2, ar: "02 · إرخاء", en: "02 · Loosen" },
  { num: 3, ar: "03 · خيوط", en: "03 · Threads" },
  { num: 4, ar: "04 · غلاف", en: "04 · Canopy" },
  { num: 5, ar: "05 · الكشف", en: "05 · Reveal" },
];

export default function CocoonTransformation({
  products = PRODUCTS,
  onAddToCart,
}) {
  const { isAr } = useLanguage();
  const canvasRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const animRef = useRef({
    stage: 0,
    progress: 0,
    isTransforming: false,
    time: 0,
    threads: Array.from({ length: 140 }, (_, i) => ({
      angle: (i / 140) * Math.PI * 2 + (Math.random() - 0.5) * 0.2,
      speed: 0.6 + Math.random() * 1.4,
      radius: 40 + Math.random() * 260,
      curl: (Math.random() - 0.5) * 2.2,
      alpha: 0.25 + Math.random() * 0.65,
    })),
  });

  const [stage, setStage] = useState(0);
  const [isTransforming, setIsTransforming] = useState(false);

  // أنيميشن الشرنقة على الـ Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeStage = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeStage();
    window.addEventListener("resize", resizeStage);

    let rafId = 0;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawCocoonStage = () => {
      rafId = requestAnimationFrame(drawCocoonStage);
      const st = animRef.current;
      st.time += reducedMotion ? 0.004 : 0.02;

      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.clearRect(0, 0, w, h);

      if (st.isTransforming) {
        st.progress = Math.min(1, st.progress + (reducedMotion ? 0.04 : 0.0085));
        const nextStage =
          st.progress < 0.2
            ? 1
            : st.progress < 0.4
            ? 2
            : st.progress < 0.65
            ? 3
            : st.progress < 0.92
            ? 4
            : 5;

        if (nextStage !== st.stage) {
          st.stage = nextStage;
          setStage(nextStage);
          if (nextStage === 5) {
            st.isTransforming = false;
            setIsTransforming(false);
          }
        }
      }

      const glowR = 110 + st.progress * 240;
      const radGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, glowR);
      radGrad.addColorStop(0, `rgba(237, 222, 194, ${0.26 + st.progress * 0.14})`);
      radGrad.addColorStop(0.5, `rgba(211, 149, 78, ${0.12 + st.progress * 0.1})`);
      radGrad.addColorStop(1, "rgba(37, 44, 24, 0)");
      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, w, h);

      const threadExpansion = Math.max(0, (st.progress - 0.18) / 0.82);
      if (threadExpansion > 0) {
        for (let i = 0; i < st.threads.length; i++) {
          const th = st.threads[i];
          const reach = th.radius * threadExpansion * (Math.min(w, h) / 480);
          const a = th.angle + st.time * 0.22 * th.speed + st.progress * 2.4;
          const x1 = cx + Math.cos(a) * (24 + reach * 0.35);
          const y1 = cy + Math.sin(a) * (32 + reach * 0.35);
          const x2 = cx + Math.cos(a + th.curl * 0.4) * (42 + reach);
          const y2 = cy + Math.sin(a + th.curl * 0.4) * (42 + reach);

          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.quadraticCurveTo(x1, y1, x2, y2);
          ctx.strokeStyle =
            i % 3 === 0
              ? `rgba(211, 149, 78, ${th.alpha * threadExpansion * 0.75})`
              : `rgba(248, 243, 233, ${th.alpha * threadExpansion * 0.5})`;
          ctx.lineWidth = i % 5 === 0 ? 1.6 : 0.85;
          ctx.stroke();
        }
      }

      const cocoonScale = Math.max(0, 1 - Math.max(0, (st.progress - 0.75) * 4));
      if (cocoonScale > 0.02) {
        ctx.save();
        ctx.translate(cx, cy + Math.sin(st.time * 1.4) * 6);
        const spinRate = 1 + st.progress * 6;
        ctx.rotate(Math.sin(st.time * spinRate) * (0.12 + st.progress * 0.55));
        ctx.scale(cocoonScale, cocoonScale);

        ctx.beginPath();
        ctx.ellipse(0, 0, 56 + st.progress * 14, 78 + st.progress * 16, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(211, 149, 78, ${0.45 + Math.sin(st.time * 3) * 0.15})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const bodyGrad = ctx.createRadialGradient(-14, -22, 8, 0, 0, 76);
        bodyGrad.addColorStop(0, "#FFFDF9");
        bodyGrad.addColorStop(0.55, "#EDDEC2");
        bodyGrad.addColorStop(1, "#B89F74");
        ctx.beginPath();
        ctx.ellipse(0, 0, 48, 68, 0, 0, Math.PI * 2);
        ctx.fillStyle = bodyGrad;
        ctx.fill();

        for (let l = -5; l <= 5; l++) {
          ctx.beginPath();
          const loosen = st.progress * 18 * Math.sin(st.time * 2 + l);
          ctx.ellipse(
            loosen * 0.25,
            l * 9,
            46 - Math.abs(l) * 3.5 + Math.abs(loosen) * 0.3,
            12,
            l * 0.14 + st.progress,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = "rgba(115, 127, 81, 0.28)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    drawCocoonStage();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeStage);
    };
  }, []);

  // حركة سكرول تلقائية مستمرة لا تتوقف وبدون شريط سكرول
  useEffect(() => {
    if (stage !== 5) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    let rafId = 0;
    const speed = 0.85;

    const tickScroll = () => {
      if (el.scrollWidth > el.clientWidth) {
        const halfWidth = el.scrollWidth / 2;
        el.scrollLeft += speed;
        if (Math.abs(el.scrollLeft) >= halfWidth) {
          el.scrollLeft = 0;
        }
      }
      rafId = requestAnimationFrame(tickScroll);
    };

    rafId = requestAnimationFrame(tickScroll);
    return () => cancelAnimationFrame(rafId);
  }, [stage, products]);

  const handleCocoonAction = () => {
    const st = animRef.current;
    if (st.stage === 5) {
      st.stage = 0;
      st.progress = 0;
      st.isTransforming = false;
      setStage(0);
      setIsTransforming(false);
      return;
    }
    if (st.isTransforming) return;
    st.isTransforming = true;
    setIsTransforming(true);
  };

  const getProductName = (p) => {
    if (typeof p.name === "object" && p.name !== null) {
      return isAr ? p.name.ar || p.name.en : p.name.en || p.name.ar;
    }
    return isAr ? p.nameAr || p.name : p.nameEn || p.name;
  };

  const ctaLabel =
    stage === 5
      ? isAr
        ? "إعادة فك الشرنقة"
        : "Rewind Cocoon"
      : isTransforming
      ? isAr
        ? "جاري الفك..."
        : "Unwinding..."
      : isAr
      ? "فك الشرنقة"
      : "Unwind Cocoon";

  const loopedProducts = [...products, ...products];

  return (
    <section className="px-4 sm:px-6 py-12">
      <div
        className="w-full max-w-7xl mx-auto rounded-[2.75rem] shadow-2xl overflow-hidden relative"
        style={{
          backgroundColor: "#252C18",
          color: "#F8F3E9",
          border: "1px solid rgba(211, 149, 78, 0.32)",
        }}
      >
        <div className="relative min-h-[560px] sm:min-h-[620px] flex flex-col justify-between p-6 sm:p-12">
          <canvas
            ref={canvasRef}
            onClick={() => {
              if (stage === 0) handleCocoonAction();
            }}
            className="absolute inset-0 w-full h-full cursor-pointer"
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pointer-events-none">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-light mt-1 text-[#F8F3E9]">
                {isAr ? "تحوّل الشرنقة" : "The Cocoon Transformation"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
              <span
                className={`px-4 py-1.5 rounded-full text-xs ${
                  isAr ? "tracking-normal" : "uppercase tracking-[0.22em]"
                }`}
                style={{
                  backgroundColor: "rgba(248, 243, 233, 0.08)",
                  border: "1px solid rgba(211, 149, 78, 0.42)",
                  color: "#EDDEC2",
                }}
              >
                {isAr ? STAGE_LABELS[stage].ar : STAGE_LABELS[stage].en}
              </span>
              <button
                type="button"
                onClick={handleCocoonAction}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-transform hover:-translate-y-0.5 shadow-lg ${
                  isAr ? "tracking-normal" : "uppercase tracking-[0.22em]"
                }`}
                style={{
                  background: "linear-gradient(115deg, #D3954E 0%, #E5B576 50%, #C5843D 100%)",
                  color: "#252C18",
                }}
              >
                {ctaLabel}
              </button>
            </div>
          </div>

          {stage < 5 && (
            <div
              className="relative z-10 my-auto text-center pointer-events-none transition-opacity duration-500"
              style={{ opacity: stage === 0 && !isTransforming ? 1 : 0 }}
            >
              <p className="font-serif italic text-xl sm:text-2xl text-[#EDDEC2]/90">
                {isAr
                  ? "اضغط على الشرنقة العائمة لإطلاق خيوط الحرير"
                  : "Click the floating cocoon to release its silk threads"}
              </p>
            </div>
          )}

          {stage === 5 && (
            <div className="relative z-20 my-auto">
              <div className="text-center mb-6">
                <p
                  className={`text-xs font-bold text-[#D3954E] ${
                    isAr ? "tracking-normal" : "uppercase tracking-[0.35em]"
                  }`}
                >
                  {isAr ? "منسوجة إلى الوجود" : "Woven into Existence"}
                </p>
                <h3 className="text-2xl sm:text-4xl mt-1 font-serif font-light text-[#F8F3E9]">
                  {isAr ? "المنتجات الأكثر طلبًا" : "Most Wanted Silk Collection"}
                </h3>
              </div>

              {/* حركة سكرول مستمرة بدون شريط سكرول */}
              <div
                ref={scrollContainerRef}
                dir="ltr"
                className="flex gap-4 overflow-hidden pb-2"
              >
                {loopedProducts.map((p, index) => {
                  const productTitle = getProductName(p);
                  return (
                    <div
                      key={`${p.id}-${index}`}
                      className="min-w-[250px] sm:min-w-[270px] max-w-[270px] shrink-0 rounded-3xl backdrop-blur-md p-3.5 flex flex-col justify-between text-start transition-all duration-300 hover:-translate-y-1"
                      style={{
                        backgroundColor: "rgba(248, 243, 233, 0.09)",
                        border: "1px solid rgba(211, 149, 78, 0.36)",
                      }}
                    >
                      <div>
                        <div className="relative mb-3">
                          <img
                            src={p.image}
                            alt={productTitle}
                            className="w-full h-36 object-cover rounded-2xl"
                          />
                          <span
                            className="absolute top-2.5 end-2.5 px-2.5 py-1 rounded-full text-[10px] font-bold shadow"
                            style={{
                              backgroundColor: "#D3954E",
                              color: "#252C18",
                            }}
                          >
                            {isAr ? "الأكثر طلبًا" : "Most Wanted"}
                          </span>
                        </div>
                        <div className="text-xl font-serif text-[#F8F3E9] line-clamp-1">
                          {productTitle}
                        </div>
                        <div className="text-xs font-bold mt-0.5 text-[#D3954E]">
                          {p.price} {isAr ? "ج.م" : "EGP"}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => onAddToCart && onAddToCart(p, e)}
                        className={`mt-3 w-full py-2.5 rounded-full text-[11px] font-bold transition-opacity hover:opacity-90 ${
                          isAr ? "tracking-normal" : "uppercase tracking-[0.2em]"
                        }`}
                        style={{ backgroundColor: "#D3954E", color: "#252C18" }}
                      >
                        {isAr ? "أضف للسلة" : "Add to Bag"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div
            className={`relative z-10 grid grid-cols-5 gap-2 pt-6 text-[10px] sm:text-xs ${
              isAr ? "tracking-normal" : "uppercase tracking-[0.16em]"
            }`}
            style={{ borderTop: "1px solid rgba(208, 185, 142, 0.18)" }}
          >
            {STEPS.map((s) => {
              const active = s.num <= stage;
              return (
                <div
                  key={s.num}
                  className={`transition-colors duration-300 ${active ? "font-bold" : ""}`}
                  style={{ color: active ? "#D3954E" : "rgba(237, 222, 194, 0.45)" }}
                >
                  {isAr ? s.ar : s.en}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}