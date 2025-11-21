"use client";

import Image from 'next/image';
import ProductCard03 from './ProductCard03';

const womenProducts = [
  {
    id: 1,
    name: 'Men Mustard Printed Hooded Sweatshirt',
    price: 39.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop',
    rating: 5,
    saleTag: 'SALE'
  },
  {
    id: 2,
    name: 'Leg-o-mutton Sleeves Top with Button',
    price: 49.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=400&fit=crop',
    rating: 5,
    saleTag: 'SALE'
  },
  {
    id: 3,
    name: 'Women A-line Maroon Dress',
    price: 59.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&h=400&fit=crop',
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

export default function WomensFashionSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Side - Section Info */}
          <div className="lg:col-span-1 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Styles for Women | Up to 70% off
            </h2>
            <p className="text-gray-600 text-sm mb-4">Up to 70% off</p>
            <button className="text-orange-500 hover:text-orange-600 font-medium text-sm text-start">
              View More →
            </button>
          </div>

          {/* Right Side - Products */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {womenProducts.map((product) => (
              <ProductCard03 key={product.id} product={product} imageSizeClass="h-64" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}