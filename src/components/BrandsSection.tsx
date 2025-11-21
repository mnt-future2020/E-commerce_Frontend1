"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export const brands = [
  {
    name: "Adidas",
    logo: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=120&h=120&fit=crop",
  },
  {
    name: "Aeropostale",
    logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=120&fit=crop",
  },
  {
    name: "Aldo",
    logo: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=120&h=120&fit=crop",
  },
  {
    name: "AllenSolly",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=120&fit=crop",
  },
  {
    name: "Amante",
    logo: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=120&h=120&fit=crop",
  },
  {
    name: "Amkette",
    logo: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=120&h=120&fit=crop",
  },
  {
    name: "AND",
    logo: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=120&h=120&fit=crop",
  },
  {
    name: "Asics",
    logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&h=120&fit=crop",
  },
  {
    name: "Aurelia",
    logo: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=120&h=120&fit=crop",
  },
  {
    name: "Baggit",
    logo: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=120&h=120&fit=crop",
  },
  {
    name: "Bansri",
    logo: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=120&h=120&fit=crop",
  },
  {
    name: "Bata",
    logo: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=120&h=120&fit=crop",
  },
];

export default function BrandsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [brandsPerView, setBrandsPerView] = useState(8);

  // Calculate brands per view based on screen size
  const updateBrandsPerView = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) {
        setBrandsPerView(8); // Desktop: show 8 items (match CategorySection)
      } else if (window.innerWidth >= 768) {
        setBrandsPerView(6); // Tablet: show 6 items
      } else {
        setBrandsPerView(4); // Mobile: show 4 items
      }
    }
  };

  // Handle mounting and responsive updates
  useEffect(() => {
    updateBrandsPerView();

    const handleResize = () => {
      updateBrandsPerView();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    const maxSlide = Math.max(0, brands.length - brandsPerView);
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  // Calculate total dots needed for individual brand navigation
  const totalDots = Math.max(1, brands.length - brandsPerView + 1);
  const maxSlideIndex = Math.max(0, brands.length - brandsPerView);

  // Dynamic dot navigation logic
  const getDotNavigation = () => {
    const totalSlides = brands.length - brandsPerView + 1;

    if (totalSlides <= 3) {
      // If 3 or fewer slides, show all dots
      return {
        visibleDots: totalSlides,
        startDot: 0,
        dots: Array.from({ length: totalSlides }, (_, i) => i),
      };
    }

    if (currentSlide <= 1) {
      // Position 0-1: Show first 3 dots
      return {
        visibleDots: 3,
        startDot: 0,
        dots: [0, 1, 2],
      };
    } else if (currentSlide === 2) {
      // Position 2: Show dots 1-4
      return {
        visibleDots: 4,
        startDot: 0,
        dots: [0, 1, 2, 3],
      };
    } else if (currentSlide === 3) {
      // Position 3: Show dots 1-5
      return {
        visibleDots: 5,
        startDot: 0,
        dots: [0, 1, 2, 3, 4],
      };
    } else if (currentSlide >= totalSlides - 2) {
      // Last 2 positions: Show last 3 dots
      return {
        visibleDots: 3,
        startDot: totalSlides - 3,
        dots: [totalSlides - 3, totalSlides - 2, totalSlides - 1],
      };
    } else {
      // Middle positions: Show 5 dots centered around current
      const start = Math.max(0, currentSlide - 2);
      const end = Math.min(totalSlides - 1, start + 4);
      const adjustedStart = Math.max(0, end - 4);

      return {
        visibleDots: 5,
        startDot: adjustedStart,
        dots: Array.from({ length: 5 }, (_, i) => adjustedStart + i).filter(
          (i) => i < totalSlides
        ),
      };
    }
  };

  const dotNavigation = getDotNavigation();

  // Handle mouse wheel scroll
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault(); // Prevent page scroll

    if (e.deltaY > 0) {
      // Scrolling down/right - go to next slide
      if (currentSlide < maxSlideIndex) {
        nextSlide();
      }
    } else if (e.deltaY < 0) {
      // Scrolling up/left - go to previous slide
      if (currentSlide > 0) {
        prevSlide();
      }
    }
  };
  return (
    <section className="bg-white py-6 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative" onWheel={handleWheel}>
          {/* Brands Slider */}
          <div className="overflow-hidden rounded-lg relative">
            {/* Left Click Area */}
            {currentSlide > 0 && (
              <div
                onClick={prevSlide}
                className="absolute left-0 top-0 w-1/4 h-full z-10 cursor-pointer"
                title="Previous brands"
              />
            )}

            {/* Right Click Area */}
            {currentSlide < maxSlideIndex && (
              <div
                onClick={nextSlide}
                className="absolute right-0 top-0 w-1/4 h-full z-10 cursor-pointer"
                title="Next brands"
              />
            )}

            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${
                  currentSlide * (100 / brandsPerView)
                }%)`,
              }}
            >
              {brands.map((brand, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex flex-col items-center group cursor-pointer px-2"
                  style={{ width: `${100 / brandsPerView}%` }}
                >
                  <Link
                    href={`/products?brand=${encodeURIComponent(
                      brand.name.toLowerCase()
                    )}`}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 mb-3 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-200 group-hover:scale-105">
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs md:text-sm font-medium text-gray-700 text-center group-hover:text-orange-500 transition-colors">
                      {brand.name}
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Pagination Dots */}
          {totalDots > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              {dotNavigation.dots.map((dotIndex) => {
                const isActive = currentSlide === dotIndex;
                const isClickable = dotIndex <= maxSlideIndex;

                return (
                  <button
                    key={dotIndex}
                    onClick={() => isClickable && goToSlide(dotIndex)}
                    disabled={!isClickable}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? "bg-gray-500 w-4"
                        : isClickable
                        ? "bg-gray-300 hover:bg-gray-400 w-2 cursor-pointer"
                        : "bg-gray-200 w-2 cursor-default"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
