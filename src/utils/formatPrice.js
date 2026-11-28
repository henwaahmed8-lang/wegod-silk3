export function formatPrice(price, lang = "en") {
  const num = Number(price) || 0;
  if (lang === "ar") {
    return `${num.toLocaleString("ar-EG")} ج.م`;
  }
  return `${num.toLocaleString("en-US")} EGP`;
}