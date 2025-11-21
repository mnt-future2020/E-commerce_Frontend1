"use client";

import Image from "next/image";
import ProductCard01 from "./ProductCard01";

const digitalProducts = [
  {
    id: 1,
    name: "Windows 11 Pro Professional Retail License",
    price: 79.99,
    originalPrice: 199.99,
    image:
      "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=300&h=200&fit=crop",
    rating: 5,
    saleTag: "SALE",
  },
  {
    id: 2,
    name: "Avast Business Antivirus Pro Plus 2021",
    price: 155.99,
    originalPrice: 299.99,
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=200&fit=crop",
    rating: 5,
    saleTag: "SALE",
  },
  {
    id: 3,
    name: "Roll over image to zoom in Read sample",
    price: 89.99,
    originalPrice: 149.99,
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
    rating: 5,
    saleTag: "SALE",
  },
  {
    id: 4,
    name: "MC Dungeons Launcher",
    price: 24.99,
    originalPrice: 49.99,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=200&fit=crop",
    rating: 5,
    saleTag: "SALE",
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center space-x-1 mb-2">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
          }`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  );
};

export default function DigitalProductsSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-bold text-gray-900">
            Best Digital Products on Internet
          </h2>
          <button className="text-orange-500 hover:text-orange-600 font-medium text-sm">
            View More →
          </button>
        </div>

        <p className="text-gray-600 mb-8">Save more than 50%</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {digitalProducts.map((product) => (
            <ProductCard01 key={product.id} product={product} imageSizeClass="w-64 h-64" />
          ))}
        </div>
      </div>
    </section>
  );
}
