"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Search, User, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalItems } = useCart();

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-black text-white text-center py-2 text-xs sm:text-sm relative">
        <span>Sign up and get 20% off to your first order. </span>
        <Link href="/signup" className="underline font-semibold hover:text-gray-200">
          Sign Up Now
        </Link>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300">
          <X size={14} />
        </button>
      </div>

      {/* Main navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu button */}
            <button
              className="lg:hidden mr-3"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="text-xl sm:text-2xl font-black tracking-widest text-black font-display"
            >
              SHOP.CO
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <button className="flex items-center text-sm font-medium text-gray-700 hover:text-black">
                  Shop <ChevronDown size={16} className="ml-1" />
                </button>
                {/* Dropdown */}
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {["T-shirts", "Jeans", "Shirts", "Shorts", "Hoodie"].map((cat) => (
                    <Link
                      key={cat}
                      href={`/shop?category=${cat}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/shop?sale=true" className="text-sm font-medium text-gray-700 hover:text-black">On Sale</Link>
              <Link href="/shop?new=true" className="text-sm font-medium text-gray-700 hover:text-black">New Arrivals</Link>
              <Link href="/brands" className="text-sm font-medium text-gray-700 hover:text-black">Brands</Link>
            </div>

            {/* Search Bar */}
            <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Right icons */}
            <div className="flex items-center space-x-3">
              <button
                className="lg:hidden text-gray-700 hover:text-black"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search size={20} />
              </button>
              <Link href="/cart" className="relative text-gray-700 hover:text-black">
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>
              <Link href="/account" className="text-gray-700 hover:text-black">
                <User size={22} />
              </Link>
            </div>
          </div>

          {/* Mobile search */}
          {searchOpen && (
            <div className="lg:hidden pb-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white py-4 px-6 space-y-4">
            {["Shop", "On Sale", "New Arrivals", "Brands"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(" ", "-")}`}
                className="block text-sm font-medium text-gray-700 hover:text-black"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
