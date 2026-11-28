import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Sun, Moon, Menu, User, Globe } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

const LOGO_URL = "/logo.png";

export default function Header({ onOpenMenu }) {
  const { isDark, toggleTheme } = useTheme();
  const { isAr, toggleLang } = useLanguage();
  const { cartCount, setIsCartOpen, cartBounce, cartButtonRef } = useCart();
  const { isAuthenticated, user, orders } = useAuth();
  const { pathname } = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", labelEn: "Home", labelAr: "الرئيسية" },
    { to: "/shop", labelEn: "Shop", labelAr: "المتجر" },
    { to: "/story", labelEn: "Our Story", labelAr: "قصتنا" },
    { to: "/process", labelEn: "Our Process", labelAr: "رحلتنا" },
    { to: "/contact", labelEn: "Contact", labelAr: "تواصل" },
  ];

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-50 px-4 sm:px-8">
      <div
        className={`max-w-6xl mx-auto px-6 sm:px-10 h-20 sm:h-24 flex items-center justify-between gap-4 rounded-full backdrop-blur-2xl border transition-all duration-500 ${
          isScrolled
            ? "bg-[#F8F3E9]/75 dark:bg-[#0B0F08]/70 border-[#D0B98E]/60 dark:border-[#D3954E]/35 shadow-2xl shadow-[#404B2C]/15 dark:shadow-black/60"
            : "bg-[#F8F3E9]/55 dark:bg-[#0B0F08]/45 border-[#D0B98E]/40 dark:border-[#D3954E]/20 shadow-lg shadow-[#404B2C]/5"
        }`}
      >
        {/* اللوجو */}
        <Link
          to="/"
          className="flex items-center justify-center h-16 sm:h-20 w-28 sm:w-36 overflow-hidden shrink-0"
        >
          <img
            src={LOGO_URL}
            alt="WEGOD - اجعل لوجودك وجود"
            className="w-full h-full object-contain scale-[1.08] -translate-y-1 dark:brightness-0 dark:invert transition-all duration-300"
          />
        </Link>

        {/* روابط التنقل في المنتصف */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`${
                  isAr
                    ? "text-[13px] tracking-normal"
                    : "text-[11px] uppercase tracking-[0.18em]"
                } transition-colors duration-300 ${
                  active
                    ? "text-[#C98E4B] font-bold"
                    : "text-[#404B2C]/85 dark:text-[#EDDEC2]/85 hover:text-[#C98E4B] font-medium"
                }`}
              >
                {isAr ? link.labelAr : link.labelEn}
              </Link>
            );
          })}

          <Link
            to="/login"
            state={{ defaultTab: "orders" }}
            className={`${
              isAr
                ? "text-[13px] tracking-normal"
                : "text-[11px] uppercase tracking-[0.18em]"
            } transition-colors duration-300 ${
              pathname === "/login"
                ? "text-[#C98E4B] font-bold"
                : "text-[#404B2C]/85 dark:text-[#EDDEC2]/85 hover:text-[#C98E4B] font-medium"
            }`}
          >
            {isAr
              ? orders?.length > 0
                ? `طلباتي (${orders.length})`
                : "طلباتي"
              : orders?.length > 0
              ? `My Orders (${orders.length})`
              : "My Orders"}
          </Link>
        </nav>

        {/* أيقونات اللغة والوضع الليلي وتسجيل الدخول والسلة */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
            title={isAr ? "English" : "العربية"}
            className="p-1.5 rounded-full text-[#404B2C] dark:text-[#EDDEC2] hover:text-[#C98E4B] transition-colors"
          >
            <Globe className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-1.5 rounded-full text-[#404B2C] dark:text-[#EDDEC2] hover:text-[#C98E4B] transition-colors"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-[#D3954E]" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <Link
            to="/login"
            state={{ defaultTab: "profile" }}
            aria-label={isAr ? "تسجيل الدخول" : "Login"}
            title={
              isAuthenticated
                ? user?.name
                : isAr
                ? "تسجيل الدخول / عميل جديد"
                : "Login / New Account"
            }
            className={`relative p-1.5 rounded-full transition-colors ${
              pathname === "/login" || isAuthenticated
                ? "text-[#C98E4B] dark:text-[#D3954E]"
                : "text-[#404B2C] dark:text-[#EDDEC2] hover:text-[#C98E4B]"
            }`}
          >
            <User className="w-5 h-5" />
            {isAuthenticated && (
              <span className="absolute top-1 end-1 w-2 h-2 rounded-full bg-[#737F51] ring-2 ring-[#F8F3E9] dark:ring-[#0B0F08]" />
            )}
          </Link>

          <button
            ref={cartButtonRef}
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart"
            className={`relative p-1.5 rounded-full text-[#404B2C] dark:text-[#EDDEC2] hover:text-[#C98E4B] transition-transform duration-300 ${
              cartBounce ? "scale-125 text-[#C98E4B]" : ""
            }`}
          >
            <ShoppingBag className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C98E4B] text-[#FFFDF9] text-[10px] font-bold flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open Menu"
            className="lg:hidden p-1.5 text-[#404B2C] dark:text-[#EDDEC2] hover:text-[#D3954E] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}