"use client";

import Image from 'next/image';
import ProductCard03 from './ProductCard03';

const audioProducts = [
  {
    id: 1,
    name: 'JBL C115 TWS by Harman',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop',
    rating: 5,
    saleTag: 'SALE'
  },
  {
    id: 2,
    name: 'OnePlus Bullets Wireless Z Bass Edition',
    price: 49.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop',
    rating: 5,
    saleTag: 'SALE'
  },
  {
    id: 3,
    name: 'Apple AirPods Pro',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=300&fit=crop',
    rating: 5,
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

export default function AudioProductsSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Side - Products */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {audioProducts.map((product) => (
              <ProductCard03 key={product.id} product={product} imageSizeClass="h-48" />
            ))}
          </div>

          {/* Right Side - Earbuds Offer */}
          <div className="lg:col-span-1 bg-white rounded-2xl p-6 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">On Earbuds | Up to 60% off</h3>
            <p className="text-gray-600 text-sm mb-4">Which Earbuds are you looking for?</p>
            <button className="text-orange-500 hover:text-orange-600 font-medium text-sm text-start">
              View More →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}