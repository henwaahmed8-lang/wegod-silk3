import React from "react";
import HeroSection from "../components/sections/HeroSection";
import FeaturedCollection from "../components/sections/FeaturedCollection";
import BlackFridaySection from "../components/sections/BlackFridaySection";
import CocoonTransformation from "../components/sections/CocoonTransformation";
import StoryTeaser from "../components/sections/StoryTeaser";
import ReviewsSection from "../components/sections/ReviewsSection";
import FloatingCocoons from "../components/silk-effects/FloatingCocoons";
import { useCart } from "../context/CartContext";

export default function HomePage() {
  const { addToCart } = useCart();

  return (
    <div>
      <FloatingCocoons />
      <HeroSection />
      <FeaturedCollection />
      <BlackFridaySection />
      <CocoonTransformation onAddToCart={(product, e) => addToCart(product, e)} />
      <StoryTeaser />
      <ReviewsSection />
    </div>
  );
}