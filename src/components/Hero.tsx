'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  const slides = [
    {
      id: 1,
      badge: "SPECIAL OFFER",
      title: "GAMING",
      subtitle: "SALE",
      description: "Discover the latest gaming gear with incredible discounts. From high-performance laptops to gaming accessories.",
      discount: "50% OFF",
      // external image URL (no local file required)
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1200&q=80&auto=format&fit=crop",
      alt: "Gaming setup with laptop and accessories"
    },
    {
      id: 2,
      badge: "NEW ARRIVAL",
      title: "TECH",
      subtitle: "DEALS",
      description: "Explore cutting-edge technology and smart devices. Premium quality at unbeatable prices.",
      discount: "40% OFF",
      // external image URL example
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=80&auto=format&fit=crop",
      alt: "Modern tech devices and gadgets"
    }
  ];
  // Use a single static slide (first slide)
  const slide = slides[0];

  return (
    <section className=" bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-gray-200 to-gray-300 rounded-3xl overflow-hidden min-h-[400px] md:min-h-[500px]">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400/20 rounded-full"></div>
            <div className="absolute top-20 right-20 w-16 h-16 bg-orange-400/20 rounded-full"></div>
            <div className="absolute bottom-20 left-20 w-12 h-12 bg-red-400/20 rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-blue-400/20 rounded-full"></div>
            
            {/* Geometric shapes */}
            <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-green-400/30 rotate-45"></div>
            <div className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-purple-400/30 rotate-12"></div>
          </div>

          {/* Slides Container */}
          <div className="relative z-10 flex items-center h-full">
            <div className="w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full p-8 md:p-12">
                {/* Left Content */}
                <div className="flex flex-col justify-center">
                  {/* Logo */}
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-md flex items-center justify-center">
                      <span className="text-white font-bold text-lg">e</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800">eShop</span>
                  </div>

                  <div className="mb-4">
                    <span className="text-sm font-medium text-gray-600 bg-white px-3 py-1 rounded-full">
                      {slide.badge}
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    <span className="text-gray-800">{slide.title} {slide.subtitle}</span>
                  </h1>

                  <div className="text-5xl md:text-6xl font-bold text-gray-400 mb-8">
                    {slide.discount}
                  </div>

                  <Link
                    href="/products"
                    className="inline-block bg-gradient-to-r from-orange-400 to-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-500 hover:to-red-600 transition-all duration-200 w-fit"
                  >
                    SHOP NOW
                  </Link>
                </div>

                {/* Right Content - Image (now a clickable banner link) */}
                <div className="relative flex items-center justify-center">
                  <Link href="/products" className="relative w-80 h-80 md:w-96 md:h-96 inline-block">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full"></div>
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg animate-bounce">
                      <span className="text-2xl">🎯</span>
                    </div>
                    
                    <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg animate-pulse">
                      <span className="text-2xl">🏆</span>
                    </div>

                    {/* Badge */}
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold transform rotate-12">
                      EXCLUSIVE
                      <br />
                      <span className="text-xs">ARRIVALS</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Static banner — carousel controls removed */}
        </div>
      </div>
    </section>
  );
}