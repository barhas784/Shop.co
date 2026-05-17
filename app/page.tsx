import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import StarRating from "@/components/StarRating";
import { products, brands, dressStyles, reviews } from "@/data/products";

export default function HomePage() {
  const newArrivals = products.slice(0, 4);
  const topSelling = products.slice(4, 8);

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row items-center min-h-[80vh] py-12 gap-8">
            <div className="flex-1 z-10">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black font-display leading-none tracking-tight mb-6">
                FIND CLOTHES<br />
                THAT MATCHES<br />
                YOUR STYLE
              </h1>
              <p className="text-gray-500 text-base sm:text-lg max-w-md mb-8 leading-relaxed">
                Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
              </p>
              <Link
                href="/shop"
                className="inline-block bg-black text-white px-10 py-4 rounded-full font-semibold text-base hover:bg-gray-800 transition-colors"
              >
                Shop Now
              </Link>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-gray-200">
                {[
                  { value: "200+", label: "International Brands" },
                  { value: "2,000+", label: "High-Quality Products" },
                  { value: "30,000+", label: "Happy Customers" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-black font-display">{stat.value}</div>
                    <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex-1 relative hidden lg:block">
              <div className="relative h-[550px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=800&q=90"
                  alt="Fashion models"
                  fill
                  className="object-cover rounded-2xl"
                  priority
                />
                {/* Decorative stars */}
                <div className="absolute top-16 right-8 text-4xl">✦</div>
                <div className="absolute bottom-24 left-4 text-2xl">✦</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS TICKER */}
      <section className="bg-black text-white py-5 overflow-hidden">
        <div className="flex animate-none">
          <div className="flex items-center gap-12 px-8 min-w-full justify-around">
            {brands.map((brand) => (
              <span key={brand} className="text-xl sm:text-2xl font-black font-display tracking-widest whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-3xl sm:text-4xl font-black font-display text-center mb-10">NEW ARRIVALS</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/shop?new=true"
            className="inline-block border border-gray-300 text-black px-10 py-3 rounded-full font-medium hover:bg-black hover:text-white transition-colors"
          >
            View All
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="border-t border-gray-200" />
      </div>

      {/* TOP SELLING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-3xl sm:text-4xl font-black font-display text-center mb-10">TOP SELLING</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {topSelling.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/shop"
            className="inline-block border border-gray-300 text-black px-10 py-3 rounded-full font-medium hover:bg-black hover:text-white transition-colors"
          >
            View All
          </Link>
        </div>
      </section>

      {/* BROWSE BY DRESS STYLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="bg-gray-50 rounded-3xl p-8 sm:p-12">
          <h2 className="text-3xl sm:text-4xl font-black font-display text-center mb-8">
            BROWSE BY DRESS STYLE
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {dressStyles.map((style) => (
              <Link
                key={style.name}
                href={`/shop?style=${style.name.toLowerCase()}`}
                className="relative rounded-2xl overflow-hidden group"
                style={{ height: "200px" }}
              >
                <Image
                  src={style.image}
                  alt={style.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                <span className="absolute top-4 left-5 font-bold text-xl sm:text-2xl text-white drop-shadow-lg">
                  {style.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl sm:text-4xl font-black font-display">OUR HAPPY CUSTOMERS</h2>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
              <ArrowRight size={14} className="rotate-180" />
            </button>
            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <StarRating rating={review.rating} />
              <div className="flex items-center gap-2 mt-3 mb-3">
                <span className="font-bold text-sm">{review.author}</span>
                {review.verified && (
                  <span className="text-green-500">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                &ldquo;{review.comment}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
