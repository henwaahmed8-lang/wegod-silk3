import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import RoutineBuilder from "../components/sections/RoutineBuilder";

export default function RoutinePage() {
  const { isAr } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F8F3E9] dark:bg-[#11150C] transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#737F51] dark:text-[#D3954E] hover:opacity-80"
        >
          <ArrowLeft className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`} />
          <span>{isAr ? "العودة للرئيسية" : "Back to Home"}</span>
        </Link>
      </div>

      <RoutineBuilder />
    </div>
  );
}