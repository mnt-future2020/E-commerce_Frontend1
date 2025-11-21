"use client";

import Image from 'next/image';
import ProductCard03 from './ProductCard03';

const watchProducts = [
  {
    id: 1,
    name: 'Mast & Harbour Women Teal Green Analogue Watch',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=300&fit=crop',
    rating: 5,
    saleTag: 'SALE'
  },
  {
    id: 2,
    name: 'Oris Men Grey Analogue Aviation Big Crown',
    price: 1299.99,
    originalPrice: 1599.99,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=300&h=300&fit=crop',
    rating: 5,
    saleTag: 'SALE'
  },
  {
    id: 3,
    name: 'DressBerry Women Brown Analogue Watch',
    price: 199.99,
    originalPrice: 299.99,
    image: 'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=300&h=300&fit=crop',
    rating: 4,
    saleTag: 'SALE'
  }
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center space-x-1 mb-2">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
        </svg>
      ))}
    </div>
  );
};

export default function WatchesSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Side - Section Title */}
          <div className="lg:col-span-1 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Products On Sale</h2>
            <p className="text-gray-600 text-sm mb-4">Products On Sale</p>
            <button className="text-orange-500 hover:text-orange-600 font-medium text-sm text-start">
              View More →
            </button>
          </div>

          {/* Right Side - Products */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {watchProducts.map((product) => (
              <ProductCard03 key={product.id} product={product} imageSizeClass="h-48" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}