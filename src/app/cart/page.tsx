"use client";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/types";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center mt-20 mb-20">
        <div className="mb-6 text-6xl">🛒</div>
        <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Your cart is empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Start shopping to add items to your cart!</p>
        <Link href="/" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">🛍️ Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className=" space-txt bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden border border-slate-200 dark:border-slate-700">
              {cart.map((item: CartItem) => (
                <div key={item.id} className="flex items-center justify-between p-8 border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                  <div className="flex items-center gap-6 flex-1">
                    <div className="w-32 h-32 bg-linear-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-contain" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="font-bold text-xl text-slate-900 dark:text-white">{item.name}</h3>
                      <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-lg">{item.price.toFixed(2)}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="text-right pl-6">
                    <p className="text-lg font-bold text-slate-900 dark:text-white mb-3">{(item.price * item.quantity).toFixed(2)}</p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className=" space-txt px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold transition"
                    >
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className=" space-txt bg-linear-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900 dark:to-indigo-800 rounded-xl p-6 border border-indigo-200 dark:border-indigo-700 sticky top-20">
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Order Summary</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-700 dark:text-gray-300">Subtotal:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 dark:text-gray-300">Shipping:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">Free</span>
                </div>
                <div className="border-t border-indigo-300 dark:border-indigo-600 pt-4 flex justify-between">
                  <span className="text-xl font-bold text-slate-900 dark:text-white">Total:</span>
                  <span className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{total.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-lg font-bold shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105">
                💳 Checkout
              </button>
              <Link href="/" className="block text-center mt-4 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition font-semibold">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}