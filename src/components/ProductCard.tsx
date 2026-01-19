"use client";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card bg-white dark:bg-slate-800 border-0 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative h-56 w-full mb-4 p-5 bg-linear-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-lg overflow-hidden">
         {/* Note: Configure domains in next.config.js for external images */}
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          className="object-contain p-3 group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <h2 className="text-xl font-bold mb-2 p-5 text-slate-900 dark:text-white">{product.name}</h2>
      <p className="text-gray-500 p-5 dark:text-gray-400 text-sm mb-4">{product.description.substring(0, 60)}...</p>
      <div className="flex items-center justify-between mb-4">
        <span className="text-2xl p-5 font-bold text-indigo-600 dark:text-indigo-400">{product.price}</span>
      </div>
      <div className="mt-4 p-5 flex gap-3">
        <Link 
          href={`/product/${product.id}`} 
          className="flex-1 btn-outline text-center"
        >
          View Details
        </Link>
        <button
          onClick={() => addToCart(product)}
          className="flex-1 btn-primary"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}