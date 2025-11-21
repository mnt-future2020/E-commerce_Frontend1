"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import ProductCard01 from "./ProductCard01";

const smartphones = [
  {
    id: 1,
    name: "Samsung Galaxy Z Fold6 5G",
    price: 1899.99,
    originalPrice: 2199.99,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop",
    rating: 5,
    saleTag: "SALE",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra 5G",
    price: 1199.99,
    originalPrice: 1399.99,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop",
    rating: 5,
    saleTag: "SALE",
  },
  {
    id: 3,
    name: "APPLE iPhone 13 Pro Max Gold",
    price: 1099.99,
    originalPrice: 1299.99,
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=300&h=300&fit=crop",
    rating: 4,
    saleTag: "SALE",
  },
  {
    id: 4,
    name: "APPLE iPhone 13 Pro Max Gold",
    price: 999.99,
    originalPrice: 1199.99,
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&h=300&fit=crop",
    rating: 5,
    saleTag: "SALE",
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center space-x-1">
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

export default function SmartphonesSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [phonesPerView, setPhonesPerView] = useState(4);

  // Calculate phones per view based on screen size
  const updatePhonesPerView = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) {
        setPhonesPerView(4); // Desktop: show 4 phones
      } else if (window.innerWidth >= 768) {
        setPhonesPerView(2); // Tablet: show 2 phones
      } else {
        setPhonesPerView(1); // Mobile: show 1 phone
      }
    }
  };

  // Handle mounting and responsive updates
  useEffect(() => {
    updatePhonesPerView();

    const handleResize = () => {
      updatePhonesPerView();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    const maxSlide = Math.max(0, smartphones.length - phonesPerView);
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  // Calculate total dots needed for individual phone navigation
  const totalDots = Math.max(1, smartphones.length - phonesPerView + 1);
  const maxSlideIndex = Math.max(0, smartphones.length - phonesPerView);

  // Dynamic dot navigation logic
  const getDotNavigation = () => {
    const totalSlides = smartphones.length - phonesPerView + 1;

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
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-bold text-gray-900">
            Smartphones & Basic Mobiles
          </h2>
          <button className="text-orange-500 hover:text-orange-600 font-medium text-sm">
            View More →
          </button>
        </div>

        <p className="text-gray-600 mb-8">Top deals on smartphones</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {smartphones.map((product) => (
            <ProductCard01 key={product.id} product={product} imageSizeClass="w-64 h-64" />
          ))}
        </div>
      </div>
    </section>
  );
}
