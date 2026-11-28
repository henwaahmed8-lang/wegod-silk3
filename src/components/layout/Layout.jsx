import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import MobileMenu from "./MobileMenu";
import CartDrawer from "../cart/CartDrawer";
import SilkCursorTrail from "../silk-effects/SilkCursorTrail";
import ScrollSilkSpine from "../silk-effects/ScrollSilkSpine";
import JumpingCocoon from "../silk-effects/JumpingCocoon";

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3E9] dark:bg-[#0B0F08] text-[#404B2C] dark:text-[#F8F3E9] transition-colors duration-300 relative overflow-x-clip">
      <SilkCursorTrail />
      <ScrollSilkSpine />
      <JumpingCocoon />

      <Header onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer />

      <main className="flex-1 relative z-10">{children}</main>

      <Footer />
    </div>
  );
}