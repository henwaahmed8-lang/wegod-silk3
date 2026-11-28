import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function ContactPage() {
  const { isAr } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="text-center mb-10 space-y-2">
        <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#D3954E]">
          {isAr ? "تواصل معنا" : "Get in Touch"}
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light leading-[1.3] text-[#404B2C] dark:text-[#F8F3E9]">
          {isAr ? "نحن هنا لمساعدتك" : "We'd Love to Hear From You"}
        </h1>
      </div>

      {sent ? (
        <div className="p-10 rounded-3xl text-center bg-[#EDDEC2]/40 dark:bg-[#141A0F] border border-[#D3954E]/40 space-y-3">
          <CheckCircle2 className="w-12 h-12 text-[#D3954E] mx-auto" />
          <h2 className="text-2xl font-serif">
            {isAr ? "تم استلام رسالتك بنجاح!" : "Message Received!"}
          </h2>
          <p className="text-sm opacity-75">
            {isAr
              ? "سيتواصل معك فريق وجود في أقرب وقت."
              : "The WEGOD team will get back to you shortly."}
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-10 rounded-3xl bg-[#EDDEC2]/30 dark:bg-[#141A0F] border border-[#D0B98E]/40 dark:border-[#D3954E]/25 space-y-5"
        >
          <input
            required
            type="text"
            placeholder={isAr ? "الاسم بالكامل" : "Full Name"}
            className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-[#0B0F08] border border-[#D0B98E]/50 dark:border-[#D3954E]/30 outline-none focus:border-[#D3954E]"
          />
          <input
            required
            type="tel"
            placeholder={isAr ? "رقم الهاتف / واتساب" : "Phone / WhatsApp Number"}
            className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-[#0B0F08] border border-[#D0B98E]/50 dark:border-[#D3954E]/30 outline-none focus:border-[#D3954E]"
          />
          <textarea
            required
            rows={4}
            placeholder={isAr ? "اكتب رسالتك أو استفسارك عن بشرتك وشعرك..." : "Your message or skincare/haircare inquiry..."}
            className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-[#0B0F08] border border-[#D0B98E]/50 dark:border-[#D3954E]/30 outline-none focus:border-[#D3954E]"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] text-[#EDDEC2] hover:bg-[#D3954E] hover:text-[#1B2214] dark:bg-[#D3954E] dark:text-[#1B2214] transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{isAr ? "إرسال الرسالة" : "Send Message"}</span>
          </button>
        </form>
      )}
    </section>
  );
}