"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LayoutGrid, List } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { brands as brandLogos } from "@/components/BrandsSection";
import ProductCard07 from "@/components/ProductCard07";

// Product data for different categories
const productData = {
  furniture: [
    {
      id: 1,
      name: "Majestic Wooden Hub Velvet Chair",
      price: 2200,
      originalPrice: 2499,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE",
    },
    {
      id: 2,
      name: "DecorNation Julius Upholstered Platform Bed",
      price: 5800,
      originalPrice: 6999,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE",
    },
    {
      id: 3,
      name: "Couchette® Bean Bag",
      price: 3200,
      originalPrice: 3999,
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE",
    },
    {
      id: 4,
      name: "Modern Sectional Sofa",
      price: 8500,
      originalPrice: 9999,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE",
    },
    {
      id: 5,
      name: "Luxury Dining Set",
      price: 12000,
      originalPrice: 14999,
      image:
        "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE",
    },
    {
      id: 6,
      name: "Executive Office Chair",
      price: 4500,
      originalPrice: 5499,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE",
    },
  ],
  fashion: [
    {
      id: 1,
      name: "Designer Cotton T-Shirt",
      price: 899,
      originalPrice: 1299,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE",
    },
    {
      id: 2,
      name: "Premium Denim Jeans",
      price: 2499,
      originalPrice: 3499,
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE",
    },
    {
      id: 3,
      name: "Casual Summer Dress",
      price: 1899,
      originalPrice: 2499,
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE",
    },
  ],
  electronics: [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 3999,
      originalPrice: 5999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE",
    },
    {
      id: 2,
      name: "Smart LED TV 43 inch",
      price: 25999,
      originalPrice: 32999,
      image:
        "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE",
    },
  ],
};

const categoryData = {
  furniture: {
    name: "Furniture",
    subcategories: [
      {
        name: "Chair",
        image:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop",
      },
      {
        name: "Couch",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop",
      },
      {
        name: "Bed",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=100&h=100&fit=crop",
      },
      {
        name: "Dining Table",
        image:
          "https://images.unsplash.com/photo-1549497538-303791108f95?w=100&h=100&fit=crop",
      },
    ],
  },
  fashion: {
    name: "Fashion",
    subcategories: [
      {
        name: "T-Shirts",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
      },
      {
        name: "Jeans",
        image:
          "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop",
      },
      {
        name: "Dresses",
        image:
          "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=100&fit=crop",
      },
      {
        name: "Shoes",
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop",
      },
    ],
  },
  electronics: {
    name: "Electronics",
    subcategories: [
      {
        name: "Headphones",
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop",
      },
      {
        name: "TV",
        image:
          "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=100&h=100&fit=crop",
      },
      {
        name: "Laptop",
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&h=100&fit=crop",
      },
      {
        name: "Mobile",
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&h=100&fit=crop",
      },
    ],
  },
};

// brandLogos imported from components/BrandsSection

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

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "furniture";

  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("relevance");
  const [showCount, setShowCount] = useState(12);
  const [currentCategory, setCurrentCategory] = useState(categoryParam);

  useEffect(() => {
    setCurrentCategory(categoryParam);
  }, [categoryParam]);

  // Get current category data
  const currentCategoryData =
    categoryData[currentCategory as keyof typeof categoryData] ||
    categoryData.furniture;
  const currentProducts =
    productData[currentCategory as keyof typeof productData] ||
    productData.furniture;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="flex items-center space-x-4 text-base text-gray-600">
            <Link href="/" className="hover:text-gray-900">
              Home
            </Link>
            <span className="text-gray-400" aria-hidden>{'>'}</span>
            <Link href="/category" className="hover:text-gray-900">
              Category
            </Link>
            <span className="text-gray-400" aria-hidden>{'>'}</span>
            <span className="text-gray-900">{currentCategoryData.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            {/* Attributes */}
            <div className="bg-white rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Attributes</h3>
                <button className="text-orange-500 text-sm">Filter</button>
              </div>

              {/* Color Filter */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">Color</h4>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {[
                    "bg-blue-500",
                    "bg-gray-800",
                    "bg-gray-900",
                    "bg-gray-700",
                    "bg-orange-300",
                    "bg-blue-600",
                    "bg-red-500",
                    "bg-gray-900",
                    "bg-purple-600",
                    "bg-orange-200",
                    "bg-gray-800",
                    "bg-pink-200",
                  ].map((color, index) => (
                    <button
                      key={index}
                      className={`w-8 h-8 rounded ${color} border-2 ${
                        selectedColors.includes(color)
                          ? "border-gray-900"
                          : "border-gray-300"
                      }`}
                      onClick={() => {
                        if (selectedColors.includes(color)) {
                          setSelectedColors(
                            selectedColors.filter((c) => c !== color)
                          );
                        } else {
                          setSelectedColors([...selectedColors, color]);
                        }
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Colors Dropdown */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Colors</h4>
                <select className="w-full border border-gray-300 rounded px-3 py-2">
                  <option>All Colors</option>
                </select>
              </div>
            </div>

            {/* Brands */}
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Brands</h3>
                <button className="text-orange-500 text-sm">Filter</button>
              </div>

              <div className="grid grid-cols-5 gap-4 mb-4 items-center place-items-center">
                {brandLogos.map((brand, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (selectedBrands.includes(brand.name)) {
                        setSelectedBrands(
                          selectedBrands.filter((b) => b !== brand.name)
                        );
                      } else {
                        setSelectedBrands([...selectedBrands, brand.name]);
                      }
                    }}
                    className={`flex items-center justify-center h-16 rounded-md overflow-hidden bg-white/0 hover:bg-gray-50 transition-colors`}
                  >
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      width={112}
                      height={112}
                      className="object-contain rounded-md w-28 h-28"
                    />
                  </button>
                ))}
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-orange-500 text-white py-2 px-4 rounded-full hover:bg-orange-600">
                  Filter
                </button>
                <button className="flex-1 border border-orange-500 text-orange-500 py-2 px-4 rounded-full hover:bg-orange-600">
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Products Header */}
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">Products</h1>
              <div className="flex items-center space-x-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>

                <div className="flex items-center space-x-2">
                  <span className="text-sm">Show:</span>
                  <select
                    value={showCount}
                    onChange={(e) => setShowCount(Number(e.target.value))}
                    className="rounded px-2 py-1"
                  >
                    <option value={12}>12</option>
                    <option value={24}>24</option>
                    <option value={48}>48</option>
                  </select>
                </div>

                <div className="flex rounded border border-gray-200">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 transition-colors ${
                      viewMode === "grid" ? "bg-gray-200 text-gray-900" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 transition-colors ${
                      viewMode === "list" ? "bg-gray-200 text-gray-900" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category Subcategories */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">
                {currentCategoryData.name} Category
              </h2>
              <div className="space-x-6 flex overflow-x-auto py-2">
                {currentCategoryData.subcategories.map((category, index) => (
                  <Link 
                    key={index} 
                    href={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-center hover:opacity-80 transition-opacity"
                  >
                    <div className="w-16 h-16 mx-auto mb-2 rounded-lg overflow-hidden">
                      <Image
                        src={category.image}
                        alt={category.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm text-gray-400 font-medium">{category.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Products Grid/List */}
            <div
              className={`${
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-4"
              }`}
            >
              {currentProducts.map((product) => (
                <ProductCard07 key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
