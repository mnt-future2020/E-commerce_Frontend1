"use client";

import ProductCard05 from './ProductCard05';

const kidsProducts = [
  {
    id: 1,
    name: 'Historical Costume for Boys',
    price: 55.99,
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=300&h=300&fit=crop',
    rating: 4,
    description: 'Classic historical costume for themed events',
    category: 'kids',
    inStock: true
  },
  {
    id: 2,
    name: 'Baby Boys Gentleman Outfit Suits',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=300&h=300&fit=crop',
    rating: 5,
    description: 'Smart and comfy suit set for baby boys',
    category: 'kids',
    inStock: true
  },
  {
    id: 3,
    name: 'Breakfast Ruffle Trim',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=300&fit=crop',
    rating: 5,
    description: 'Soft ruffle-trimmed pieces for everyday wear',
    category: 'kids',
    inStock: true
  },
  {
    id: 4,
    name: 'T-Shirt and Strap Dress',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop',
    rating: 5,
    description: 'Easy-wear summer dress set',
    category: 'kids',
    inStock: true
  }
];
export default function KidsSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Kid&apos;s Section</h2>
          <button className="text-orange-500 hover:text-orange-600 font-medium text-sm">
            View More →
          </button>
        </div>
        
        <p className="text-gray-600 mb-8">Fun, Fashionable, and built for adventure - discover endless possibilities in our Kid&apos;s Section</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kidsProducts.map((product) => (
            <ProductCard05 key={product.id} product={product} imageSizeClass="h-72" />
          ))}
        </div>
      </div>
    </section>
  );
}