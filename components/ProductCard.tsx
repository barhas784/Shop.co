"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/types";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const hasDiscount = product.originalPrice && product.discount;

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative bg-gray-50 rounded-xl overflow-hidden aspect-square mb-3">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full ${
            product.badge === "New" ? "bg-green-500 text-white" : "bg-red-500 text-white"
          }`}>
            {product.badge}
          </span>
        )}
      </div>

      <div>
        <h3 className="font-semibold text-sm sm:text-base text-gray-900 mb-1.5 group-hover:text-black line-clamp-1">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={12}
              className={star <= Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">{product.rating}/5</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-black">${product.price}</span>
          {hasDiscount && (
            <>
              <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
              <span className="text-red-500 text-xs font-semibold bg-red-50 px-1.5 py-0.5 rounded-full">
                -{product.discount}%
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
