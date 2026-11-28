import React from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const LOGO_URL = "/logo.png";

export default function Footer() {
  const { isAr } = useLanguage();

  const exploreLinks = [
    { to: "/shop", labelAr: "المتجر", labelEn: "Shop" },
    { to: "/story", labelAr: "قصة وجود", labelEn: "Our Story" },
    { to: "/process", labelAr: "مراحل الإنتاج", labelEn: "Our Process" },
    { to: "/contact", labelAr: "تواصل معنا", labelEn: "Contact Us" },
  ];

  return (
    <footer
      dir={isAr ? "rtl" : "ltr"}
      className="bg-[#404B2C] dark:bg-[#0B0F08] text-[#F8F3E9] border-t border-[#D3954E]/30 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10">
          {/* العمود الأول: هوية وجود */}
          <div className="md:col-span-5 space-y-3 text-start">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={LOGO_URL}
                alt="WEGOD"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
              <span className="font-editorial tracking-[0.22em] text-lg text-[#F8F3E9]">
                WEGOD
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-[#EDDEC2]/85 leading-relaxed max-w-md">
              {isAr
                ? "وجود.. رحلة الحرير الطبيعي من مصدره إلى روتين عنايتك. إحياء لصناعة الحرير المصري بتمكين سيداتنا."
                : "WEGOD.. a natural silk journey from source to daily ritual, reviving Egyptian silk craftsmanship and empowering women."}
            </p>
          </div>

          {/* العمود الثاني: استكشف */}
          <div className="md:col-span-3 space-y-3 text-start">
            <h3 className="text-xs font-bold text-[#D3954E] tracking-wider">
              {isAr ? "استكشف" : "Explore"}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#EDDEC2]/85">
              {exploreLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#D3954E] transition-colors inline-block"
                  >
                    {isAr ? item.labelAr : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: الشحن والدفع والتواصل */}
          <div className="md:col-span-4 space-y-3 text-start">
            <h3 className="text-xs font-bold text-[#D3954E] tracking-wider">
              {isAr ? "الشحن والدفع" : "Shipping & Payment"}
            </h3>
            <p className="text-xs sm:text-sm text-[#EDDEC2]/85 leading-relaxed">
              {isAr ? (
                <>
                  شحن مجاني للطلبات فوق{" "}
                  <span dir="ltr" className="inline-block font-semibold text-[#F8F3E9]">
                    500
                  </span>{" "}
                  ج.م · الدفع عند الاستلام أو عبر{" "}
                  <span dir="ltr" className="inline-block font-semibold text-[#F8F3E9]">
                    InstaPay
                  </span>
                  .
                </>
              ) : (
                "Free shipping on orders over 500 EGP · Cash on Delivery or InstaPay."
              )}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#EDDEC2]/90">
              <a
                href="https://wa.me/201025534024"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={isAr ? "تواصل مع وجود على واتساب" : "Chat with WEGOD on WhatsApp"}
                className="inline-flex items-center gap-1.5 hover:text-[#D3954E] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D3954E] shrink-0" />
                <span dir="ltr" className="font-medium text-[#F8F3E9]">
                  010 25534024
                </span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61572773919654"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={isAr ? "صفحة وجود على فيسبوك" : "WEGOD on Facebook"}
                className="inline-flex items-center gap-1.5 hover:text-[#D3954E] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 text-[#D3954E] shrink-0 fill-current"
                >
                  <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z" />
                </svg>
                <span className="font-medium text-[#F8F3E9]">وجود-wegod</span>
              </a>
            </div>
          </div>
        </div>

        {/* سطر الحقوق السفلي */}
        <div className="pt-6 border-t border-[#EDDEC2]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#EDDEC2]/70">
          <p dir="ltr" className="text-center sm:text-start">
            © 2026 WEGOD For Sustainable Development.
          </p>
          <p className="text-[#EDDEC2]/60">
            {isAr ? "من المزرعة إلى الزجاجة · حرير طبيعي 100%" : "Farm-to-Bottle · Pure Natural Silk"}
          </p>
        </div>
      </div>
    </footer>
  );
}