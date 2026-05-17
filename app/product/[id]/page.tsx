"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Minus, Plus, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products, reviews } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import StarRating from "@/components/StarRating";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === Number(params.id)) || products[0];
  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fallbackRelated = products.filter((p) => p.id !== product.id).slice(0, 4);

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const thumbImages = [product.image, product.image, product.image];

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-black">Home</Link>
        <ChevronRight size={14} />
        <Link href="/shop" className="hover:text-black">Shop</Link>
        <ChevronRight size={14} />
        <span className="text-black">{product.name}</span>
      </div>

      {/* Product Main */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Images */}
        <div className="flex gap-4 lg:flex-1">
          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {thumbImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                  activeImage === i ? "border-black" : "border-transparent"
                }`}
              >
                <Image src={img} alt="" width={80} height={80} className="object-cover w-full h-full" />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="relative flex-1 bg-gray-50 rounded-2xl overflow-hidden aspect-square">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
        </div>

        {/* Info */}
        <div className="lg:flex-1">
          <h1 className="text-3xl sm:text-4xl font-black font-display leading-tight mb-3">
            {product.name.toUpperCase()}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={product.rating} />
            <span className="text-sm text-gray-500">{product.rating}/5</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-black">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-gray-400 line-through text-xl">${product.originalPrice}</span>
                <span className="bg-red-50 text-red-500 text-sm font-bold px-2 py-1 rounded-full">
                  -{product.discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="border-t border-gray-100 pt-6" />

          {/* Color */}
          <div className="mb-6">
            <p className="text-sm font-semibold mb-3">Select Colors</p>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedColor === color ? "border-black scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: color, outline: "2px solid #e5e7eb", outlineOffset: "2px" }}
                />
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6" />

          {/* Size */}
          <div className="mb-8">
            <p className="text-sm font-semibold mb-3">Choose Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedSize === size ? "bg-black text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-black">
                <Minus size={18} />
              </button>
              <span className="font-semibold w-6 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="hover:text-black">
                <Plus size={18} />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3 rounded-full font-semibold text-sm transition-colors ${
                added ? "bg-green-600 text-white" : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 border-b border-gray-200">
        <div className="flex gap-8">
          {["Product Details", "Rating & Reviews", "FAQs"].map((tab) => {
            const key = tab.toLowerCase().replace(" & ", "").replace(" ", "");
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(key)}
                className={`pb-4 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === key ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reviews */}
      {activeTab === "ratingreviews" && (
        <div className="py-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">All Reviews ({reviews.length})</h3>
            <div className="flex items-center gap-3">
              <button className="border border-gray-300 px-3 py-1.5 rounded-full text-sm">Latest</button>
              <button className="bg-black text-white px-4 py-1.5 rounded-full text-sm font-semibold">
                Write a Review
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reviews.concat(reviews).slice(0, 6).map((review, i) => (
              <div key={i} className="border border-gray-200 rounded-2xl p-6">
                <StarRating rating={review.rating} />
                <div className="flex items-center gap-2 mt-3 mb-3">
                  <span className="font-bold text-sm">{review.author}</span>
                  {review.verified && <span className="text-green-500">✓</span>}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">&ldquo;{review.comment}&rdquo;</p>
                <p className="text-xs text-gray-400 mt-3">Posted on {review.date}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="border border-gray-300 px-8 py-3 rounded-full text-sm font-medium hover:bg-black hover:text-white transition-colors">
              Load More Reviews
            </button>
          </div>
        </div>
      )}

      {activeTab === "productdetails" && (
        <div className="py-8 text-gray-600 text-sm leading-relaxed max-w-2xl">
          <p>{product.description}</p>
          <ul className="mt-4 space-y-2 list-disc list-inside">
            <li>Premium quality fabric</li>
            <li>Machine washable</li>
            <li>Available in multiple sizes</li>
            <li>Sustainable manufacturing process</li>
          </ul>
        </div>
      )}

      {activeTab === "faqs" && (
        <div className="py-8 text-sm text-gray-600 space-y-4 max-w-2xl">
          <div><strong>What is the return policy?</strong><p className="mt-1">We accept returns within 30 days of purchase.</p></div>
          <div><strong>How do I know my size?</strong><p className="mt-1">Check our size guide above or contact customer support.</p></div>
        </div>
      )}

      {/* You Might Also Like */}
      <section className="mt-16">
        <h2 className="text-2xl sm:text-3xl font-black font-display text-center mb-8">YOU MIGHT ALSO LIKE</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {(relatedProducts.length > 0 ? relatedProducts : fallbackRelated).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
