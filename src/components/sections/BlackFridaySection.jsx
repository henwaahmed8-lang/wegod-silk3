import React, { useState } from "react";
import { Sparkles, ShoppingBag, Tag } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useCart } from "../../context/CartContext";

const BLACK_FRIDAY_OFFERS = [
  {
    id: "bf-glow-duo",
    src: "https://i.pinimg.com/736x/d2/92/cc/d292cc36349bfd170c7d209094ca9a1e.jpg",
    titleAr: "باقة نضارة البشرة بالحرير",
    titleEn: "Silk Skin Radiance Duo",
    subtitleAr: "صابون الحرير (200 ج.م) + الليفة الحريرية (250 ج.م)",
    subtitleEn: "Silk Soap (200 EGP) + Silk Loofah (250 EGP)",
    oldPrice: 450,
    price: 375,
    badgeAr: "وفر 75 ج.م",
    badgeEn: "SAVE 75 EGP",
  },
  {
    id: "bf-hair-ritual",
    src: "https://i.pinimg.com/736x/83/d4/16/83d4167b7964e6b63530ba975531dccc.jpg",
    titleAr: "روتين الشعر الحريري المتكامل",
    titleEn: "Complete Silk Hair Ritual",
    subtitleAr: "ماسك الشعر (280 ج.م) + سيروم الحرير (250 ج.م)",
    subtitleEn: "Silk Hair Mask (280 EGP) + Silk Serum (250 EGP)",
    oldPrice: 530,
    price: 440,
    badgeAr: "الأكثر طلبًا",
    badgeEn: "MOST WANTED",
  },
  {
    id: "bf-cocoon-care",
    src: "https://i.pinimg.com/736x/fc/c3/42/fcc3420d9ca0349b86898fa2accdd827.jpg",
    titleAr: "باقة العناية اليومية بالشرانق",
    titleEn: "Daily Cocoon Care Bundle",
    subtitleAr: "سيروم الحرير (250 ج.م) + الشرانق (80 ج.م) + صابون (200 ج.م)",
    subtitleEn: "Silk Serum (250 EGP) + Cocoons (80 EGP) + Silk Soap (200 EGP)",
    oldPrice: 530,
    price: 430,
    badgeAr: "خصم بلاك فرايداي",
    badgeEn: "BLACK FRIDAY DEAL",
  },
];

function resolveOfferUrl(offer) {
  const raw = offer.imageUrl?.trim() || offer.src?.trim();
  if (!raw) return "/logo.png";
  return /^https?:\/\//i.test(raw) ? raw : encodeURI(raw);
}

function OfferImage({ offer, alt, onResolvedSrc }) {
  const initialSrc = resolveOfferUrl(offer);
  const [src, setSrc] = useState(initialSrc);

  const handleLoad = () => {
    if (onResolvedSrc) {
      onResolvedSrc(src);
    }
  };

  const handleError = () => {
    if (src !== "/logo.png") {
      setSrc("/logo.png");
      if (onResolvedSrc) {
        onResolvedSrc("/logo.png");
      }
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onLoad={handleLoad}
      onError={handleError}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function BlackFridaySection() {
  const { isAr } = useLanguage();
  const { addToCart } = useCart();
  const [resolvedImages, setResolvedImages] = useState({});

  const handleResolvedSrc = (offerId, validSrc) => {
    setResolvedImages((prev) =>
      prev[offerId] === validSrc ? prev : { ...prev, [offerId]: validSrc }
    );
  };

  const handleAddOffer = (offer, e) => {
    const cartImage = resolvedImages[offer.id] || resolveOfferUrl(offer);

    addToCart(
      {
        id: offer.id,
        name: isAr ? offer.titleAr : offer.titleEn,
        nameAr: offer.titleAr,
        nameEn: offer.titleEn,
        price: offer.price,
        image: cartImage,
        img: cartImage,
        thumbnail: cartImage,
        quantity: 1,
      },
      e
    );
  };

  return (
    <section
      id="black-friday"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#404B2C] dark:bg-[#0B0F08] text-[#F8F3E9] border-y border-[#D3954E]/30 transition-colors duration-500 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 end-1/4 w-80 h-80 rounded-full bg-[#D3954E]/15 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D3954E]/20 border border-[#D3954E]/45 text-[#EDDEC2] text-xs font-semibold tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D3954E]" />
            <span>
              {isAr
                ? "عروض بلاك فرايداي لفترة محدودة"
                : "BLACK FRIDAY LIMITED EDIT"}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light text-[#FFFDF9] leading-[1.3]">
            {isAr ? (
              <>
                خصومات حصرية على{" "}
                <span className="text-[#D3954E]">باقات وجود</span>
              </>
            ) : (
              <>
                Exclusive <span className="italic text-[#D3954E]">WEGOD</span>{" "}
                Black Friday Sets
              </>
            )}
          </h2>

          <p className="text-sm text-[#EDDEC2]/85 leading-relaxed">
            {isAr
              ? "اختَر باقة العناية المناسبة لبشرتك أو شعرك بسعر مميز قبل انتهاء فترة العروض."
              : "Curated silk skincare and haircare bundles at special seasonal pricing while stock lasts."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BLACK_FRIDAY_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="group flex flex-col justify-between rounded-3xl overflow-hidden bg-[#F8F3E9] dark:bg-[#141A0E] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/40 shadow-xl shadow-black/25 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE6DC] dark:bg-[#191F12]">
                  <OfferImage
                    offer={offer}
                    alt={isAr ? offer.titleAr : offer.titleEn}
                    onResolvedSrc={(validSrc) =>
                      handleResolvedSrc(offer.id, validSrc)
                    }
                  />
                  <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#D3954E] text-[#FFFDF9] shadow">
                    <Tag className="w-3 h-3" />
                    {isAr ? offer.badgeAr : offer.badgeEn}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-2.5">
                  <h3 className="text-xl font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? offer.titleAr : offer.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#586342] dark:text-[#D0B98E] leading-relaxed">
                    {isAr ? offer.subtitleAr : offer.subtitleEn}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#404B2C]/12 dark:border-[#EDDEC2]/15 flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#C98E4B] dark:text-[#D3954E]">
                    {offer.price} {isAr ? "ج.م" : "EGP"}
                  </span>
                  <span className="text-xs line-through text-[#7C8467] dark:text-[#9BA581]">
                    {offer.oldPrice} {isAr ? "ج.م" : "EGP"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleAddOffer(offer, e)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#404B2C] hover:bg-[#2D351E] dark:bg-[#D3954E] dark:hover:bg-[#C98E4B] text-[#FFFDF9] dark:text-[#11150C] transition-colors shrink-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{isAr ? "أضف للسلة" : "Add to Cart"}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}