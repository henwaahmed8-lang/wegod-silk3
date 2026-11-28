import React, { useRef, useState } from "react";
import { Play, Upload } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function BrandFilmSection() {
  const { isAr } = useLanguage();
  const [videoSrc, setVideoSrc] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoSrc(URL.createObjectURL(file));
    }
  };

  return (
    <section id="brand-film" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <p className="text-xs uppercase tracking-[0.32em] font-bold text-[#D3954E]">
          {isAr ? "02 · فيلم البراند" : "02 · The Brand Film"}
        </p>
        <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#404B2C] dark:text-[#F8F3E9]">
          {isAr ? "شاهد رحلة الحرير" : "Witness the Silk Journey"}
        </h2>
      </div>

      <div className="relative aspect-video w-full rounded-[2.5rem] overflow-hidden border border-[#D0B98E]/50 dark:border-[#D3954E]/35 bg-[#252C18] shadow-2xl flex items-center justify-center">
        {videoSrc ? (
          <video
            src={videoSrc}
            controls
            autoPlay
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80"
              alt="WEGOD Brand Film Cover"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="relative z-10 text-center text-[#F8F3E9] px-6 space-y-5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-20 h-20 mx-auto rounded-full bg-[#D3954E] text-[#1B2214] flex items-center justify-center shadow-[0_0_40px_rgba(211,149,78,0.55)] hover:scale-105 transition-transform"
              >
                <Play className="w-8 h-8 fill-current ms-1" />
              </button>

              <div>
                <p className="font-serif text-2xl sm:text-3xl">
                  {isAr ? "مساحة الفيديو الرسمي لوجود" : "Official WEGOD Brand Film Stage"}
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-[#EDDEC2]/75 mt-2">
                  {isAr
                    ? "اضغط لتجربة تشغيل ملف الفيديو الخاص بالبراند (.mp4)"
                    : "Click to load & preview your official .mp4 brand video"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-[0.2em] border border-[#EDDEC2]/40 hover:border-[#D3954E] text-[#EDDEC2]"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{isAr ? "اختيار فيديو" : "Load Brand Video"}</span>
              </button>
            </div>
          </>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </section>
  );
}