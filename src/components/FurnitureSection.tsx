"use client";

import Image from 'next/image';
import ProductCard01 from './ProductCard01';

const furnitureProducts = [
  {
    id: 1,
    name: 'Decoration Julius Upholstered Platform Bed',
    price: 899.99,
    originalPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    rating: 4,
    saleTag: 'OFF'
  },
  {
    id: 2,
    name: 'Single couch',
    price: 549.99,
    originalPrice: 699.99,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop',
    rating: 5,
    saleTag: 'OFF'
  },
  {
    id: 3,
    name: 'Orange interior decor and furniture',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    rating: 5,
    saleTag: 'OFF'
  },
  {
    id: 4,
    name: 'Flower pots',
    price: 49.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    rating: 5,
    saleTag: 'OFF'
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

export default function FurnitureSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Top Rated Furniture Products</h2>
          <button className="text-orange-500 hover:text-orange-600 font-medium text-sm">
            View More →
          </button>
        </div>
        
        <p className="text-gray-600 mb-8">Top Rated Products</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {furnitureProducts.map((product) => (
            <ProductCard01 key={product.id} product={product} imageSizeClass="w-64 h-64" />
          ))}
        </div>
      </div>
    </section>
  );
}