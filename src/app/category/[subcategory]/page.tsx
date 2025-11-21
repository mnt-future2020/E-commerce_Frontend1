"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LayoutGrid, List } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { brands as brandLogos } from "@/components/BrandsSection";
import ProductCard07 from "@/components/ProductCard07";

// Subcategory product data
const subcategoryProductData = {
  chair: [
    {
      id: 1,
      name: "Urban Ladder Contour Chair & Ottoman",
      price: 2200,
      originalPrice: 2999,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE"
    },
    {
      id: 2,
      name: "Zikra Solid Wood Meera Arm Chair",
      price: 20000,
      originalPrice: 25999,
      image: "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE"
    },
    {
      id: 3,
      name: "Urban Ladder Hagen Lounge Chair",
      price: 25000,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE"
    },
    {
      id: 4,
      name: "Executive Leather Office Chair",
      price: 15000,
      originalPrice: 18999,
      image: "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE"
    },
    {
      id: 5,
      name: "Modern Accent Chair",
      price: 12000,
      originalPrice: 15999,
      image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE"
    }
  ],
  couch: [
    {
      id: 1,
      name: "Modern Sectional Sofa",
      price: 45000,
      originalPrice: 55999,
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE"
    },
    {
      id: 2,
      name: "L-Shaped Corner Sofa",
      price: 38000,
      originalPrice: 45999,
      image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE"
    }
  ],
  bed: [
    {
      id: 1,
      name: "DecorNation Julius Upholstered Platform Bed",
      price: 25000,
      originalPrice: 32999,
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE"
    },
    {
      id: 2,
      name: "King Size Wooden Bed Frame",
      price: 35000,
      originalPrice: 42999,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
      rating: 4,
      saleTag: "SALE"
    }
  ],
  "dining-table": [
    {
      id: 1,
      name: "6-Seater Dining Table Set",
      price: 28000,
      originalPrice: 35999,
      image: "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=300&fit=crop",
      rating: 5,
      saleTag: "SALE"
    }
  ]
};

// Subcategory metadata
const subcategoryData = {
  chair: {
    name: "Chair",
    parentCategory: "Furniture",
    description: "Comfortable and stylish chairs for every space"
  },
  couch: {
    name: "Couch",
    parentCategory: "Furniture", 
    description: "Premium sofas and couches for your living room"
  },
  bed: {
    name: "Bed",
    parentCategory: "Furniture",
    description: "Quality beds and bed frames for better sleep"
  },
  "dining-table": {
    name: "Dining Table",
    parentCategory: "Furniture",
    description: "Elegant dining tables for family gatherings"
  }
};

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

export default function SubcategoryPage() {
  const params = useParams();
  const subcategoryParam = params.subcategory as string;
  
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("relevance");
  const [showCount, setShowCount] = useState(12);

  // Get current subcategory data
  const currentSubcategoryData = subcategoryData[subcategoryParam as keyof typeof subcategoryData];
  const currentProducts = subcategoryProductData[subcategoryParam as keyof typeof subcategoryProductData] || [];

  // If subcategory doesn't exist, show 404 or redirect
  if (!currentSubcategoryData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Subcategory Not Found</h1>
          <Link href="/products" className="text-orange-500 hover:text-orange-600">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900">
              Home
            </Link>
            <span>/</span>
            <Link href="/category" className="hover:text-gray-900">
              Category
            </Link>
            <span>/</span>
            <span className="text-gray-900">{currentSubcategoryData.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            {/* Attributes */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Attributes</h3>
                <button className="text-orange-500 text-sm">Filter</button>
              </div>

              {/* Colors Dropdown */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">Colors</h4>
                  <button className="text-orange-500 text-sm">▼</button>
                </div>
              </div>
            </div>

            {/* Brands (use same brand list as Products page) */}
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
                <button className="flex-1 border border-gray-300 py-2 px-4 rounded-full hover:bg-gray-50">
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
                  className="rounded px-3 py-2"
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
                    className=" rounded px-2 py-1"
                  >
                    <option value={12}>12</option>
                    <option value={24}>24</option>
                    <option value={48}>48</option>
                  </select>
                </div>

                <div className="flex rounded ">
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

            {/* No Products Message */}
            {currentProducts.length === 0 && (
              <div className="text-center py-12">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your filters or browse other categories.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}