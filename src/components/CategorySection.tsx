"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const categories = [
  {
    id: "see-all",
    name: "See All",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&h=150&fit=crop",
  },
  {
    id: "furniture",
    name: "Furniture",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop",
  },
  {
    id: "fashion",
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=150&h=150&fit=crop",
  },
  {
    id: "electronics",
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=150&h=150&fit=crop",
  },
  {
    id: "digital-products",
    name: "Digital products",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=150&h=150&fit=crop",
  },
  {
    id: "home-appliances",
    name: "Home appliances",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop",
  },
  {
    id: "vegetable",
    name: "Vegetable",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=150&h=150&fit=crop",
  },
  {
    id: "decor",
    name: "Decor",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=150&h=150&fit=crop",
  },
  {
    id: "baby-care",
    name: "Baby Care",
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=150&h=150&fit=crop",
  },
  {
    id: "drinks",
    name: "Drinks",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=150&h=150&fit=crop",
  },
  {
    id: "watch",
    name: "Watch",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop",
  },
  {
    id: "mobile",
    name: "Mobile",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop",
  },
  {
    id: "games",
    name: "Games",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=150&h=150&fit=crop",
  },
];

export default function CategorySection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [categoriesPerView, setCategoriesPerView] = useState(8);

  // Calculate categories per view based on screen size
  const updateCategoriesPerView = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) {
        setCategoriesPerView(8); // Desktop: show 8 categories
      } else if (window.innerWidth >= 768) {
        setCategoriesPerView(6); // Tablet: show 6 categories
      } else {
        setCategoriesPerView(4); // Mobile: show 4 categories
      }
    }
  };

  // Handle mounting and responsive updates
  useEffect(() => {
    updateCategoriesPerView();

    const handleResize = () => {
      updateCategoriesPerView();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    const maxSlide = Math.max(0, categories.length - categoriesPerView);
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  // Calculate total dots needed for individual category navigation
  const totalDots = Math.max(1, categories.length - categoriesPerView + 1);
  const maxSlideIndex = Math.max(0, categories.length - categoriesPerView);

  // Dynamic dot navigation logic
  const getDotNavigation = () => {
    const totalSlides = categories.length - categoriesPerView + 1;

    if (totalSlides <= 3) {
      // If 3 or fewer slides, show all dots
      return {
        visibleDots: totalSlides,
        startDot: 0,
        dots: Array.from({ length: totalSlides }, (_, i) => i),
      };
    }

    if (currentSlide <= 1) {
      // Position 0-1: Show dots 1-3 (slides 1-8, 2-9, 3-10)
      return {
        visibleDots: 3,
        startDot: 0,
        dots: [0, 1, 2],
      };
    } else if (currentSlide === 2) {
      // Position 2: Show dots 1-4 (slides 1-8, 2-9, 3-10, 4-11)
      return {
        visibleDots: 4,
        startDot: 0,
        dots: [0, 1, 2, 3],
      };
    } else if (currentSlide === 3) {
      // Position 3: Show dots 1-5 (slides 1-8, 2-9, 3-10, 4-11, 5-12)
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
    <section className="bg-white py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative" onWheel={handleWheel}>
          {/* Categories Slider */}
          <div className="overflow-hidden rounded-lg relative">
            {/* Left Click Area */}
            {currentSlide > 0 && (
              <div
                onClick={prevSlide}
                className="absolute left-0 top-0 w-1/4 h-full z-10 cursor-pointer"
                title="Previous categories"
              />
            )}

            {/* Right Click Area */}
            {currentSlide < maxSlideIndex && (
              <div
                onClick={nextSlide}
                className="absolute right-0 top-0 w-1/4 h-full z-10 cursor-pointer"
                title="Next categories"
              />
            )}

            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${
                  currentSlide * (100 / categoriesPerView)
                }%)`,
              }}
            >
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex-shrink-0 flex flex-col items-center group cursor-pointer px-2"
                  style={{ width: `${100 / categoriesPerView}%` }}
                >
                  <Link
                    href={
                      category.id === "see-all"
                        ? "/products"
                        : `/products?category=${category.id}`
                    }
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 mb-3 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-200 group-hover:scale-105">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs md:text-sm font-medium text-gray-700 text-center group-hover:text-orange-500 transition-colors">
                      {category.name}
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
