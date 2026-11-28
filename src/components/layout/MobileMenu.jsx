import React from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import WegodMark from "../common/WegodMark";

export default function MobileMenu({ isOpen, onClose }) {
  const { isAr } = useLanguage();
  const { pathname } = useLocation();

  if (!isOpen) return null;

  const links = [
    { to: "/", labelEn: "Home", labelAr: "الرئيسية" },
    { to: "/shop", labelEn: "Shop", labelAr: "المتجر" },
    { to: "/story", labelEn: "Our Story", labelAr: "قصتنا" },
    { to: "/process", labelEn: "Our Process", labelAr: "رحلة الحرير" },
    { to: "/contact", labelEn: "Contact", labelAr: "تواصل معنا" },
    { to: "/cart", labelEn: "Cart", labelAr: "السلة" },
  ];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="fixed inset-0 z-50 bg-[#F8F3E9]/98 dark:bg-[#252C18]/98 text-[#404B2C] dark:text-[#F8F3E9] flex flex-col justify-between p-6 backdrop-blur-xl transition-colors duration-300"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <WegodMark className="w-9 h-7 text-[#404B2C] dark:text-[#EDDEC2]" />
          <span className="font-serif tracking-[0.22em] text-lg font-medium text-[#404B2C] dark:text-[#F8F3E9]">
            WEGOD
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Menu"
          className="p-2 rounded-full border border-[#404B2C]/25 dark:border-[#D3954E]/40 bg-[#404B2C]/5 dark:bg-transparent text-[#404B2C] dark:text-[#EDDEC2] hover:border-[#C98E4B] hover:text-[#C98E4B] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex flex-col items-center gap-3.5 my-auto w-full max-w-sm mx-auto">
        {links.map((link, idx) => {
          const isActive = pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={`w-full py-2.5 px-5 rounded-2xl text-center text-2xl sm:text-3xl font-serif transition-all duration-200 flex items-center justify-center gap-2 ${
                isActive
                  ? "text-[#C98E4B] dark:text-[#D3954E] bg-[#D3954E]/15 border border-[#D3954E]/35 font-medium"
                  : "text-[#404B2C] dark:text-[#F8F3E9] hover:text-[#C98E4B] dark:hover:text-[#D3954E] hover:bg-[#404B2C]/6 dark:hover:bg-[#F8F3E9]/8 active:scale-[0.98]"
              }`}
            >
              <span
                dir="ltr"
                className="text-xs font-sans tracking-widest text-[#C98E4B]/80 dark:text-[#D3954E]/75"
              >
                0{idx + 1}
              </span>
              <span>{isAr ? link.labelAr : link.labelEn}</span>
            </Link>
          );
        })}
      </nav>

      <p className="text-center text-xs tracking-[0.2em] uppercase text-[#404B2C]/65 dark:text-[#EDDEC2]/60">
        {isAr ? "وجود.. رحلة الحرير الطبيعي" : "Natural Silk · Timeless Beauty"}
      </p>
    </div>
  );
}