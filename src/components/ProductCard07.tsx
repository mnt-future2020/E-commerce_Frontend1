"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Heart, Eye, Repeat, ShoppingCart } from "lucide-react";

export type Product07 = {
  id: number | string;
  name: string;
  price: number;
  originalPrice: number | null;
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
  product: Product07;
  imageSizeClass?: string;
  viewMode?: "grid" | "list";
};

export default function ProductCard07({ product, imageSizeClass = "h-64", viewMode = "grid" }: Props) {
  // Unified add-to-cart implementation with view awareness so we can
  // have separate buttons/behavior for grid vs list views.
  const addToCart = (view: "grid" | "list" = "grid") => {
    try {
      const raw = localStorage.getItem("cart") || "[]";
      const cart = JSON.parse(raw);
      cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
      localStorage.setItem("cart", JSON.stringify(cart));
      // lightweight UX feedback — include view so it's clear which button fired
      // eslint-disable-next-line no-alert
      alert(`${product.name} added to cart (${view})`);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("addToCart failed", e);
    }
  };
  const [imageHovered, setImageHovered] = React.useState(false);
  if (viewMode === "list") {
    // List variant — left image, right stacked content with price and button under price
    return (
      <Link href={`/product/${product.id}`} className="block">
        <div className="rounded-lg overflow-hidden group flex items-start gap-4 p-4 cursor-pointer hover:shadow-lg transition-shadow">
          <div className="relative flex-shrink-0">
            {product.saleTag && (
              <div className="absolute top-3 left-3 z-10">
                <div className="w-9 h-9 bg-pink-500 rounded-full flex items-center justify-center shadow">
                  <span className="text-white text-xs font-bold">{product.saleTag}</span>
                </div>
              </div>
            )}

            <div
              className="relative w-72 h-72 overflow-hidden rounded-lg"
              onMouseEnter={() => setImageHovered(true)}
              onMouseLeave={() => setImageHovered(false)}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300 will-change-transform"
              />

              {/* Hover actions placed over image (appear on group hover) */}
              <div className="absolute top-3 right-3 flex flex-col items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                <button 
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  aria-label="Add to favorites" 
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm"
                >
                  <Heart className="w-4 h-4 text-gray-500" />
                </button>

                <button 
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  aria-label="Quick view" 
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm"
                >
                  <Eye className="w-4 h-4 text-gray-500" />
                </button>

                <button 
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  aria-label="Compare" 
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm"
                >
                  <Repeat className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between min-w-0">
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2 truncate">{product.name}</h3>

              <div className="mb-2">
                <StarRating rating={product.rating || 0} />
              </div>

              <p className="text-sm text-gray-500 mb-4 truncate">{product.name}</p>
            </div>

            <div className="mt-2">
              <div className="flex items-baseline space-x-3">
                <span className="text-2xl font-semibold text-gray-900">₹{product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="text-sm text-red-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                )}
              </div>

              <div className="mt-5">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart("list");
                  }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-full text-sm transition-colors ${
                    imageHovered
                      ? "bg-orange-500 text-white border-transparent"
                      : "border border-orange-300 text-orange-600 hover:bg-orange-500 hover:text-white"
                  }`}
                  aria-label={`Add ${product.name} to cart (list view)`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default: grid/card variant (existing)
  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="overflow-hidden group cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="relative">
          {/* Sale Tag */}
          {product.saleTag && (
            <div className="absolute top-4 left-4 z-10">
              <div className="w-9 h-9 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{product.saleTag}</span>
              </div>
            </div>
          )}

          {/* Image */}
            <div
              className={`relative ${imageSizeClass} mb-4 bg-gray-50 rounded-xl overflow-hidden`}
              onMouseEnter={() => setImageHovered(true)}
              onMouseLeave={() => setImageHovered(false)}
            >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300 will-change-transform"
            />

            {/* Hover Add to Cart - slides up from bottom on hover (copied from ProductCard05) */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart("grid");
              }}
              className={`absolute bottom-0 z-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 ${
                imageHovered ? "bg-gray-500" : "bg-orange-500"
              } text-white w-full py-3 rounded-b-md text-sm flex items-center justify-center`}
              aria-label={`Add ${product.name} to cart (grid view)`}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to cart
            </button>

            {/* Hover actions (stacked) */}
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

          {/* Rating */}
          <div className="mb-2">
            <StarRating rating={product.rating || 0} />
          </div>

          {/* Title */}
          <h3 className="font-semibold text-blue-900 mb-2 text-sm leading-tight text-left">{product.name}</h3>

          {/* Price */}
          <div className="flex items-center justify-start space-x-2">
            <span className="text-lg font-bold text-gray-400">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
