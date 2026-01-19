"use client";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleClick}
      className={`flex-1 btn-primary text-lg py-3 transition-all duration-300 ${
        added ? "scale-95" : "scale-100"
      }`}
    >
      {added ? "✅ Added to Cart!" : "🛒 Add to Cart"}
    </button>
  );
}