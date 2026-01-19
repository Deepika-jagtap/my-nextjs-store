"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold !text-white   hover:opacity-80 transition">
          ✨ MyStore
        </Link>
        <Link href="/cart" className="flex items-center gap-3 hover:opacity-80 transition duration-300 group">
          <span className="font-semibold text-lg text-white">🛒 Cart</span>
          {cart.reduce((acc, item) => acc + item.quantity, 0) > 0 && (
            <span className="space-txt text-white bg-amber-300 p-5 text-xs font-bold rounded-full px-3 py-1 group-hover:scale-110 transition-transform">
              {cart.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}