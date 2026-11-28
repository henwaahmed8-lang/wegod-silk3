import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

const STEPS = [
  {
    titleEn: "Silk Cocoon",
    titleAr: "شرانق الحرير",
    descEn: "Pure hand-selected Egyptian silkworm cocoons.",
    descAr: "شرانق حرير مصرية نقية منتقاة يدويًا.",
    image:
      "https://i.pinimg.com/736x/42/57/02/425702c4dc9cb8eca0ff5e7babb15202.jpg",
  },
  {
    titleEn: "Natural Processing",
    titleAr: "المعالجة الطبيعية",
    descEn: "Gentle protein extraction without harsh chemicals.",
    descAr: "استخلاص لطيف لبروتين الحرير دون مواد قاسية.",
    image:
      "https://i.pinimg.com/736x/20/82/0f/20820fbb25f04b0dd6fb4280598b4a48.jpg",
  },
  {
    titleEn: "Botanical Formula",
    titleAr: "التركيبة النباتية",
    descEn: "Blended with cold-pressed natural oils & extracts.",
    descAr: "ممزوجة بالزيوت الطبيعية والمستخلصات النقية.",
    image:
      "https://i.pinimg.com/736x/77/77/93/77779319d09bd31e441b8a1c5a585ec7.jpg",
  },
  {
    titleEn: "Sustainable Harvest",
    titleAr: "حصاد مستدام",
    descEn: "Empowered by a 98% women-led artisan team.",
    descAr: "بدعم وتمكين فريق يضم 98% من السيدات.",
    image:
      "https://i.pinimg.com/736x/cd/8c/58/cd8c587ef6fe482508efa3d719b1e18a.jpg",
  },
];

export default function StoryTeaser() {
  const { isAr } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="rounded-[2rem] bg-[#FBF8F1] dark:bg-[#141A0F] border border-[#D0B98E]/40 dark:border-[#D3954E]/25 p-6 sm:p-10 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#737F51] dark:text-[#D3954E] font-semibold">
              WEGOD
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-editorial font-normal mt-1 leading-[1.3] text-[#404B2C] dark:text-[#F8F3E9]">
              {isAr ? "قصتنا ورحلة الحرير" : "Our Story & Silk Process"}
            </h2>
          </div>

          <Link
            to="/process"
            className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#C98E4B] hover:underline"
          >
            {isAr ? "عرض الرحلة كاملة ←" : "View Full Process →"}
          </Link>
        </div>

        {/* 4-Column Horizontal Process Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {STEPS.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[#D0B98E]/60 dark:border-[#D3954E]/35 shadow-xs bg-[#EFE6D5]">
                <img
                  src={step.image}
                  alt={isAr ? step.titleAr : step.titleEn}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-3 text-sm sm:text-base font-editorial font-semibold text-[#404B2C] dark:text-[#F8F3E9]">
                {isAr ? step.titleAr : step.titleEn}
              </h3>
              <span className="w-8 h-[1.5px] bg-[#C98E4B]/70 my-1.5" />
              <p className="text-[11px] text-[#404B2C]/70 dark:text-[#EDDEC2]/70 leading-relaxed max-w-[175px]">
                {isAr ? step.descAr : step.descEn}
              </p>
            </div>
          ))}
        </div>

        {/* Subtle Bottom Pagination Indicator matching Mockup */}
        <div className="flex items-center justify-center gap-2 mt-8">
          <span className="w-2 h-2 rounded-full bg-[#404B2C] dark:bg-[#D3954E]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D0B98E]/60" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D0B98E]/60" />
        </div>
      </div>
    </section>
  );
}