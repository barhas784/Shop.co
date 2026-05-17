"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal, ChevronDown, ChevronUp, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const SIZES = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
const COLORS = ["#00C12B", "#F50505", "#F5DD05", "#F57906", "#3264FF", "#813DE4", "#FF81AF", "#FFFFFF", "#000000", "#ABABAB"];
const CATEGORIES = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];
const SORT_OPTIONS = ["Most Popular", "Newest", "Price: Low to High", "Price: High to Low"];

export default function ShopPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 200]);
  const [sortBy, setSortBy] = useState("Most Popular");
  const [sortOpen, setSortOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(["category", "price", "colors", "size"]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      return true;
    });

    switch (sortBy) {
      case "Price: Low to High": filtered.sort((a, b) => a.price - b.price); break;
      case "Price: High to Low": filtered.sort((a, b) => b.price - a.price); break;
      case "Newest": filtered.sort((a, b) => b.id - a.id); break;
    }

    return filtered;
  }, [selectedCategories, priceRange, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const FilterPanel = () => (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-base">Filters</h3>
        <SlidersHorizontal size={18} className="text-gray-500" />
      </div>

      {/* Category */}
      <div className="border-t border-gray-100 pt-5">
        <button className="flex items-center justify-between w-full" onClick={() => toggleSection("category")}>
          <span className="font-semibold text-sm">Category</span>
          {expandedSections.includes("category") ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.includes("category") && (
          <div className="mt-3 space-y-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategories((prev) =>
                  prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
                )}
                className={`flex items-center justify-between w-full text-sm py-1 ${
                  selectedCategories.includes(cat) ? "text-black font-semibold" : "text-gray-500"
                }`}
              >
                {cat}
                <ChevronRight size={14} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="border-t border-gray-100 pt-5">
        <button className="flex items-center justify-between w-full" onClick={() => toggleSection("price")}>
          <span className="font-semibold text-sm">Price</span>
          {expandedSections.includes("price") ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.includes("price") && (
          <div className="mt-4">
            <input
              type="range"
              min={0}
              max={500}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full"
            />
            <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        )}
      </div>

      {/* Colors */}
      <div className="border-t border-gray-100 pt-5">
        <button className="flex items-center justify-between w-full" onClick={() => toggleSection("colors")}>
          <span className="font-semibold text-sm">Colors</span>
          {expandedSections.includes("colors") ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.includes("colors") && (
          <div className="mt-3 flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColors((prev) =>
                  prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
                )}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  selectedColors.includes(color) ? "border-black scale-110" : "border-gray-200"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Size */}
      <div className="border-t border-gray-100 pt-5">
        <button className="flex items-center justify-between w-full" onClick={() => toggleSection("size")}>
          <span className="font-semibold text-sm">Size</span>
          {expandedSections.includes("size") ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.includes("size") && (
          <div className="mt-3 flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSizes((prev) =>
                  prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
                )}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedSizes.includes(size) ? "bg-black text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Dress Style */}
      <div className="border-t border-gray-100 pt-5">
        <button className="flex items-center justify-between w-full" onClick={() => toggleSection("style")}>
          <span className="font-semibold text-sm">Dress Style</span>
          {expandedSections.includes("style") ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expandedSections.includes("style") && (
          <div className="mt-3 space-y-2">
            {DRESS_STYLES.map((style) => (
              <button
                key={style}
                onClick={() => setSelectedStyles((prev) =>
                  prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
                )}
                className={`flex items-center justify-between w-full text-sm py-1 ${
                  selectedStyles.includes(style) ? "text-black font-semibold" : "text-gray-500"
                }`}
              >
                {style}
                <ChevronRight size={14} />
              </button>
            ))}
          </div>
        )}
      </div>

      <button className="w-full bg-black text-white py-3 rounded-full font-semibold text-sm hover:bg-gray-800 transition-colors">
        Apply Filter
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-black">Home</Link>
        <ChevronRight size={14} />
        <span className="text-black font-medium">Casual</span>
      </div>

      <div className="flex gap-8">
        {/* Desktop Filter */}
        <aside className="hidden lg:block w-64 shrink-0">
          <FilterPanel />
        </aside>

        {/* Products */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-black font-display">Casual</h1>
              <p className="text-sm text-gray-500 mt-1">Showing 1-{Math.min(paginatedProducts.length, itemsPerPage)} of {filteredProducts.length} Products</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden flex items-center gap-2 border border-gray-300 px-3 py-2 rounded-lg text-sm"
                onClick={() => setShowFilters(true)}
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
              <div className="relative">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-2"
                >
                  Sort by: <span className="font-semibold text-black">{sortBy}</span>
                  <ChevronDown size={14} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 w-48 py-2">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => { setSortBy(opt); setSortOpen(false); }}
                        className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${sortBy === opt ? "font-semibold" : ""}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 text-sm font-medium disabled:opacity-40 hover:text-black"
              >
                ← Previous
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium ${
                      currentPage === page ? "bg-black text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                {totalPages > 5 && <span className="px-1">...</span>}
              </div>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 text-sm font-medium disabled:opacity-40 hover:text-black"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Filters</h3>
              <button onClick={() => setShowFilters(false)}><X size={20} /></button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  );
}
