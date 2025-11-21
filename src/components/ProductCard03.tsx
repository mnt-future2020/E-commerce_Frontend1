"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Heart, Eye, Repeat } from "lucide-react";

export type Product03 = {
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
    <div className="flex items-center space-x-1 mb-2">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < (rating || 0) ? "text-yellow-400 fill-current" : "text-gray-300"
          }`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  );
};

type Props = {
  product: Product03;
  imageSizeClass?: string; // e.g., "h-48" or "h-64"
};

export default function ProductCard03({
  product,
  imageSizeClass = "h-80 w-64 ",
}: Props) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const raw = localStorage.getItem("cart") || "[]";
      const cart = JSON.parse(raw);
      cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${product.name} added to cart`);
    } catch (e) {
      console.error("addToCart failed", e);
    }
  };

  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="rounded-2xl overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
        <div className="relative">
          {/* Sale Tag (pill) */}
          {product.saleTag && (
            <div className="absolute top-10 left-4 z-10">
              <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {product.saleTag}
                </span>
              </div>
            </div>
          )}

          {/* Product Image */}
          <div
            className={`relative ${imageSizeClass} mb-4 bg-gray-50 rounded-md overflow-hidden`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300 z-0"
            />

            {/* Hover icons (vertical, one-by-one) - hidden until hover */}
            <div className="absolute top-3 right-3 flex flex-col items-center gap-2">
              <button 
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                aria-label="Add to favorites" 
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 delay-150"
              >
                <Heart className="w-4 h-4 text-gray-500" />
              </button>

              <button 
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                aria-label="Quick view" 
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 delay-100"
              >
                <Eye className="w-4 h-4 text-gray-500" />
              </button>

              <button 
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                aria-label="Compare" 
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 delay-50"
              >
                <Repeat className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Rating (centered) */}
          <div className="mb-2 flex justify-center">
            <StarRating rating={product.rating || 0} />
          </div>

          {/* Product Name (centered) */}
          <h3 className="font-semibold text-gray-900 mb-2 text-sm leading-tight text-center">
            {product.name}
          </h3>

          {/* Price (centered) */}
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
            <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
          </div>

          {/* Add to Cart Button */}
          <button 
            onClick={handleAddToCart}
            className="w-1/2 mx-auto block bg-white text-orange-500 border border-orange-500 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 hover:text-white transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
