"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Minus, Plus, Trash2, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, totalItems } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [promoError, setPromoError] = useState("");

  const PROMO_CODES: Record<string, number> = {
    SAVE20: 0.2,
    FIRST10: 0.1,
  };

  const discount = appliedPromo ? subtotal * (PROMO_CODES[appliedPromo] || 0) : 0;
  const delivery = items.length > 0 ? 15 : 0;
  const total = subtotal - discount + delivery;

  const applyPromo = () => {
    if (PROMO_CODES[promoCode.toUpperCase()]) {
      setAppliedPromo(promoCode.toUpperCase());
      setPromoError("");
    } else {
      setPromoError("Invalid promo code");
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h2 className="text-2xl font-black font-display mb-4">YOUR CART IS EMPTY</h2>
        <p className="text-gray-500 mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
        <Link href="/shop" className="inline-block bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-black">Home</Link>
        <ChevronRight size={14} />
        <span className="text-black font-medium">Cart</span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-black font-display mb-8">YOUR CART</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex gap-4 border border-gray-200 rounded-2xl p-4 sm:p-6">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base line-clamp-1">{item.product.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">Size: {item.selectedSize}</p>
                    <p className="text-xs text-gray-500">Color: <span className="inline-block w-3 h-3 rounded-full align-middle ml-1" style={{ backgroundColor: item.selectedColor }} /></p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                    className="text-red-400 hover:text-red-600 ml-2 shrink-0"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3 sm:mt-4">
                  <span className="font-black text-lg">${item.product.price}</span>
                  <div className="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                      className="hover:text-black"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-semibold text-sm w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                      className="hover:text-black"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-96">
          <div className="border border-gray-200 rounded-2xl p-6">
            <h2 className="font-bold text-lg mb-6">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-black">${subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-red-500">
                  <span>Discount (-{Math.round((discount / subtotal) * 100)}%)</span>
                  <span>-${discount.toFixed(0)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="font-semibold text-black">${delivery}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between">
                <span className="font-bold text-base">Total</span>
                <span className="font-black text-xl">${total.toFixed(0)}</span>
              </div>
            </div>

            {/* Promo */}
            <div className="mt-6">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Add promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-8 pr-3 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none"
                  />
                </div>
                <button
                  onClick={applyPromo}
                  className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-red-500 text-xs mt-1 ml-2">{promoError}</p>}
              {appliedPromo && <p className="text-green-600 text-xs mt-1 ml-2">✓ Promo code applied!</p>}
              <p className="text-xs text-gray-400 mt-2 ml-2">Try: SAVE20 or FIRST10</p>
            </div>

            <Link
              href="/checkout"
              className="mt-6 flex items-center justify-center gap-2 w-full bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors"
            >
              Go to Checkout <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
