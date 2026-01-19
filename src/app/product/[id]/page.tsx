import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton"; // Separate client component

// Note: In Next.js App Router, pages are Server Components by default
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return notFound();

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="flex items-center justify-center">
          <div className="relative w-full aspect-square bg-linear-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-2xl shadow-lg overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-8" />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-6">
            <div className="inline-block px-4 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 rounded-full text-sm font-semibold mb-4">
              ✨ Featured Product
            </div>
            <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">{product.name}</h1>
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                ⭐⭐⭐⭐⭐
              </div>
              <span className="text-gray-600 dark:text-gray-400">(128 reviews)</span>
            </div>
          </div>

          {/* Price */}
          <div className="space-txt bg-linear-to-r from-indigo-50 to-purple-50 dark:from-indigo-900 dark:to-purple-900 rounded-xl p-6 mb-8">
            <p className="text-gray-600 dark:text-gray-400 mb-2">Price</p>
            <p className="text-5xl font-bold text-indigo-600 dark:text-indigo-300">{product.price.toFixed(2)}</p>
            <p className="text-green-600 dark:text-green-400 font-semibold mt-2">✓ In Stock</p>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Description</h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">{product.description}</p>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Key Features</h2>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="text-indigo-600 text-xl">✓</span>
                <span className="text-gray-700 dark:text-gray-300">High Quality Product</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-indigo-600 text-xl">✓</span>
                <span className="text-gray-700 dark:text-gray-300">Free Shipping Worldwide</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-indigo-600 text-xl">✓</span>
                <span className="text-gray-700 dark:text-gray-300">2 Year Warranty</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-indigo-600 text-xl">✓</span>
                <span className="text-gray-700 dark:text-gray-300">30 Day Money Back Guarantee</span>
              </li>
            </ul>
          </div>

          {/* Add to Cart Button */}
          <div className="flex gap-4">
            <AddToCartButton product={product} />
            <button className="btn-outline flex-1">
              ❤️ Save for Later
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">🚚</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Fast Delivery</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">🔒</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Secure Payment</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">📞</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">24/7 Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
