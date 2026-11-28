import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function HeroSection() {
  const { isAr } = useLanguage();

  const stats = [
    { value: "98%", labelEn: "WOMEN-LED TEAM", labelAr: "فريق من السيدات" },
    { value: "100%", labelEn: "NATURAL SILK", labelAr: "حرير طبيعي" },
    { value: "500+", labelEn: "FREE SHIP EGP", labelAr: "شحن مجاني ج.م" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8F3E9] dark:bg-[#11150C] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      {/* Flowing Golden Silk Thread SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45 sm:opacity-55 dark:opacity-30"
      >
        <path
          d="M-60 440 C 180 410, 340 465, 580 390 C 820 315, 960 110, 1260 120 C 1360 124, 1430 90, 1500 60"
          stroke="#C98E4B"
          strokeWidth="1.2"
          className="animate-thread-flow"
        />
        <path
          d="M-80 280 C 220 210, 480 360, 820 250 C 1080 165, 1240 240, 1500 180"
          stroke="#D0B98E"
          strokeWidth="0.8"
          opacity="0.6"
        />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Text & Actions Side */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-start">
          {/* Responsive Headline */}
          <h1
            className={`${
              isAr
                ? "text-3xl sm:text-4xl lg:text-5xl leading-[1.3] tracking-normal"
                : "text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight"
            } font-editorial font-light text-[#2D351E] dark:text-[#F3EAD8]`}
          >
            {isAr ? (
              <>
                كل شيء يبدأ{" "}
                <span className="text-[#D3954E]">بخيط حرير</span>
                <br />
                <span className="text-[#D3954E]">واحد.</span>
              </>
            ) : (
              <>
                Everything Begins With
                <br />
                <span className="italic text-[#D3954E]">One Silk Thread.</span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#586342] dark:text-[#D0B98E]/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {isAr
              ? "وجود تحيي صناعة الحرير الطبيعي في مصر في رحلة متكاملة من دودة القز والشرنقة الطبيعية إلى روتين عنايتك اليومي بالبشرة والشعر."
              : "WEGOD revives the natural silk industry in Egypt, taking you on a complete journey from the silkworm and the natural cocoon all the way to your daily skincare and haircare routine."}
          </p>

          {/* Responsive Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Link
                to="/shop"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold bg-[#404B2C] text-[#F8F3E9] hover:bg-[#2D351E] dark:bg-[#D3954E] dark:text-[#11150C] dark:hover:bg-[#EDDEC2] transition-all duration-300 shadow-md hover:-translate-y-0.5"
              >
                <span>{isAr ? "استكشف المجموعة" : "EXPLORE THE COLLECTION"}</span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isAr
                      ? "rotate-180 group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </Link>

              <Link
                to="/story"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold bg-white/55 dark:bg-white/5 border border-[#404B2C]/20 dark:border-[#EDDEC2]/25 text-[#404B2C] dark:text-[#EDDEC2] hover:border-[#D3954E] hover:text-[#D3954E] transition-all duration-300"
              >
                {isAr ? "اكتشف قصتنا" : "DISCOVER OUR STORY"}
              </Link>
            </div>

            {/* Routine Builder Button */}
            <div className="flex justify-center lg:justify-start">
              <Link
                to="/routine"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold bg-[#EDDEC2]/75 dark:bg-[#191F12] border border-[#D3954E]/55 text-[#2D351E] dark:text-[#D3954E] hover:bg-[#D3954E] hover:text-[#FFFDF9] dark:hover:bg-[#D3954E] dark:hover:text-[#11150C] transition-all duration-300 shadow-sm hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-[#D3954E] group-hover:text-current transition-colors" />
                <span>{isAr ? "صمّم روتينك اليومي" : "BUILD YOUR ROUTINE"}</span>
              </Link>
            </div>
          </div>

          {/* Responsive Stats Row */}
          <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#404B2C]/12 dark:border-[#EDDEC2]/15 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg mx-auto lg:mx-0">
            {stats.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-xl sm:text-2xl font-editorial font-light text-[#C98E4B] dark:text-[#D3954E]">
                  {item.value}
                </p>
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#7C8467] dark:text-[#9BA581] font-medium">
                  {isAr ? item.labelAr : item.labelEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Organic Cocoon Visual Side */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end pb-6 lg:pb-0">
          <div className="relative w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[430px]">
            <Link
              to="/product/silk-soap"
              className="group relative block aspect-[4/4.6] cocoon-mask overflow-hidden bg-[#ECE6DC] dark:bg-[#191F12] shadow-2xl border border-[#D0B98E]/40 dark:border-[#D3954E]/25"
            >
              <img
                src="https://i.pinimg.com/736x/73/d1/f7/73d1f7c3efa069bff4e300e089139a85.jpg"
                alt={isAr ? "صابون الحرير الطبيعي" : "Natural Silk Soap"}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252C18]/75 via-[#252C18]/15 to-transparent" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}