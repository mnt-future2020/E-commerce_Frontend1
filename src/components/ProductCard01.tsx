"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";

export type Product = {
  id: number | string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  rating?: number;
  saleTag?: string;
};

const StarRating = ({ rating = 0 }: { rating?: number }) => {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < (rating || 0) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  );
};

type Props = {
  product: Product;
  // allow overriding the image size, but provide a responsive default
  imageSizeClass?: string; // e.g. "w-full h-56 md:h-64 lg:h-72"
};

export default function ProductCard01({ product, imageSizeClass = "w-full h-56 md:h-64 lg:h-72" }: Props) {
  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="rounded-lg transition-shadow overflow-hidden group p-2 w-full cursor-pointer hover:shadow-lg">
        <div className="relative p-4 flex flex-col items-center">
          {/* Sale Tag - perfect circle overlapping corner */}
          {product.saleTag && (
            <div className="absolute top-10 -left-2 z-50">
              <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center ">
                <span className="text-white text-xs font-bold">{product.saleTag}</span>
              </div>
            </div>
          )}

          {/* Product Image */}
          <div className={`relative ${imageSizeClass} mb-4 bg-gray-50 rounded-md overflow-hidden w-full`}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300 z-0"
            />
          </div>

          {/* Rating */}
          <div className="mb-2 flex justify-center">
            <StarRating rating={product.rating || 0} />
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 mb-2 text-sm md:text-base lg:text-lg leading-tight text-center px-2">
            <span className="block line-clamp-2">{product.name}</span>
          </h3>

          {/* Price */}
          <div className="flex items-center justify-center space-x-2">
            <span className="text-base md:text-lg lg:text-xl font-bold text-gray-900">₹{product.price}</span>
            <span className="text-sm md:text-sm text-red-500 line-through">₹{product.originalPrice}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
