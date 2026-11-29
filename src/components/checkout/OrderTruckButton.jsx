import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function OrderTruckButton({
  onTrigger,
  isAr = true,
  labelAr = "تأكيد الطلب الآن",
  labelEn = "Confirm Order",
  doneAr = "تم تأكيد الطلب",
  doneEn = "Order Placed",
  disabled = false,
  className = "",
}) {
  // "idle" | "animating" | "done"
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    if (phase !== "animating") return;

    const timer = setTimeout(() => {
      setPhase("done");
      if (typeof onTrigger === "function") {
        onTrigger();
      }
    }, 2400);

    return () => clearTimeout(timer);
  }, [phase, onTrigger]);

  const handleClick = (e) => {
    if (disabled || phase !== "idle") return;

    const form = e.currentTarget.closest("form");
    if (form && !form.reportValidity()) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    setPhase("animating");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || phase === "animating"}
      className={`relative overflow-hidden w-full h-14 rounded-full font-semibold text-xs uppercase tracking-[0.2em] transition-colors duration-300 flex items-center justify-center select-none ${
        phase === "done"
          ? "bg-[#2D351E] text-[#F8F3E9] dark:bg-[#404B2C] dark:text-[#EDDEC2]"
          : "bg-[#404B2C] hover:bg-[#D3954E] hover:text-[#1B2214] text-[#EDDEC2] dark:bg-[#D3954E] dark:text-[#1B2214]"
      } disabled:opacity-40 disabled:cursor-not-allowed shadow-md ${className}`}
    >
      {phase === "idle" && (
        <motion.span
          key="idle"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {isAr ? labelAr : labelEn}
        </motion.span>
      )}

      {phase === "animating" && (
        <div className="relative w-full h-full flex items-center px-6">
          {/* خط الطريق المتقطع المتحرك */}
          <motion.div
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: [0, -28], opacity: [0, 0.75, 0.75, 0] }}
            transition={{ duration: 2.2, ease: "linear" }}
            className="absolute inset-x-6 bottom-2.5 border-b-2 border-dashed border-current/45"
          />

          {/* الطرد الذي يدخل إلى الشاحنة */}
          <motion.span
            initial={{ x: -8, scale: 1, opacity: 1 }}
            animate={{ x: 34, scale: [1, 0.85, 0.4], opacity: [1, 1, 0] }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
            className="w-4 h-4 rounded-[3px] bg-[#EDDEC2] dark:bg-[#11150C] border border-current/40 shrink-0 z-10"
          />

          {/* شاحنة التوصيل */}
          <motion.div
            initial={{ x: 24, opacity: 0.85 }}
            animate={{ x: [24, 34, 240], opacity: [0.85, 1, 0] }}
            transition={{
              duration: 2.2,
              times: [0, 0.35, 1],
              ease: ["easeOut", "easeInOut"],
            }}
            className="relative flex items-center z-20"
          >
            {/* صندوق الشاحنة */}
            <div className="w-11 h-6 rounded-sm bg-current/90 relative flex items-center justify-center">
              <span className="w-5 h-[2px] bg-[#F8F3E9]/40 dark:bg-[#11150C]/40 rounded-full" />
            </div>

            {/* كابينة الشاحنة الأمامية */}
            <div className="w-4 h-5 ms-0.5 rounded-e-md bg-current flex items-center justify-end pe-0.5">
              <span className="w-1.5 h-2.5 rounded-[1px] bg-[#F8F3E9]/70 dark:bg-[#11150C]/70" />
            </div>

            {/* شعاع النور الأمامي */}
            <motion.span
              animate={{ opacity: [0.35, 0.9, 0.45] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="w-6 h-4 -me-1 rounded-e-full bg-[#D3954E]/60 blur-[2px]"
            />
          </motion.div>
        </div>
      )}

      {phase === "done" && (
        <motion.span
          key="done"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-2 font-bold"
        >
          <Check className="w-4 h-4 text-[#D3954E] dark:text-[#D3954E]" />
          <span>{isAr ? doneAr : doneEn}</span>
        </motion.span>
      )}
    </button>
  );
}