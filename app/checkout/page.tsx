"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", address: "",
    city: "", zip: "", country: "Mongolia",
    cardNumber: "", cardName: "", expiry: "", cvv: "",
  });

  const delivery = 15;
  const total = subtotal + delivery;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setOrderPlaced(true);
      clearCart();
    }
  };

  if (orderPlaced) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-black font-display mb-4">ORDER PLACED!</h1>
        <p className="text-gray-500 mb-8">Thank you for your purchase. We&apos;ll send a confirmation email shortly.</p>
        <Link href="/" className="inline-block bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/cart" className="hover:text-black">Cart</Link>
        <ChevronRight size={14} />
        <span className="text-black font-medium">Checkout</span>
      </div>

      <h1 className="text-3xl font-black font-display mb-8">CHECKOUT</h1>

      {/* Steps */}
      <div className="flex items-center gap-4 mb-10">
        {["Contact", "Shipping", "Payment"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step > i + 1 ? "bg-green-500 text-white" : step === i + 1 ? "bg-black text-white" : "bg-gray-200 text-gray-500"
            }`}>
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <span className={`text-sm font-medium ${step === i + 1 ? "text-black" : "text-gray-400"}`}>{s}</span>
            {i < 2 && <ChevronRight size={14} className="text-gray-300" />}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <form onSubmit={handleSubmit} className="flex-1">
          {/* Step 1: Contact */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg mb-4">Contact Information</h2>
              <input required type="email" placeholder="Email address" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="First name" value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
                />
                <input required placeholder="Last name" value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
                />
              </div>
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg mb-4">Shipping Address</h2>
              <input required placeholder="Street address" value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="City" value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
                />
                <input required placeholder="ZIP code" value={form.zip}
                  onChange={(e) => setForm({ ...form, zip: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
                />
              </div>
              <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              >
                <option>Mongolia</option>
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Germany</option>
                <option>Japan</option>
              </select>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg mb-4">Payment Details</h2>
              <input required placeholder="Card number" maxLength={19} value={form.cardNumber}
                onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              />
              <input required placeholder="Cardholder name" value={form.cardName}
                onChange={(e) => setForm({ ...form, cardName: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="MM/YY" maxLength={5} value={form.expiry}
                  onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
                />
                <input required placeholder="CVV" maxLength={4} value={form.cvv}
                  onChange={(e) => setForm({ ...form, cvv: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
                />
              </div>
            </div>
          )}

          <button type="submit" className="mt-8 w-full bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors">
            {step < 3 ? "Continue →" : "Place Order"}
          </button>
          {step > 1 && (
            <button type="button" onClick={() => setStep(step - 1)} className="mt-3 w-full text-sm text-gray-500 hover:text-black">
              ← Back
            </button>
          )}
        </form>

        {/* Order Summary */}
        <div className="lg:w-80">
          <div className="border border-gray-200 rounded-2xl p-5">
            <h3 className="font-bold mb-4">Order Summary ({items.length} items)</h3>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-600 truncate mr-2">{item.product.name} × {item.quantity}</span>
                  <span className="font-semibold shrink-0">${item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 mt-4 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>${delivery}</span>
              </div>
              <div className="flex justify-between font-black text-base pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
