"use client";

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Heart, Repeat, ShoppingCart, Plus, Minus, Facebook, Twitter, Instagram, Linkedin, ArchiveX } from 'lucide-react';

// Sample product data - in a real app, this would come from an API
const productData = {
  1: {
    id: 1,
    name: "Urban Ladder Contour Chair & Ottoman",
    price: 2200,
    originalPrice: 2999,
    brand: "Urban Ladder",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549497538-303791108f95?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 128,
    saleTag: "SALE",
    description: "Experience ultimate comfort with the Urban Ladder Contour Chair & Ottoman. This ergonomically designed chair features premium materials and modern styling that complements any living space.",
    features: [
      "Ergonomic design for maximum comfort",
      "Premium fabric upholstery",
      "Solid wood frame construction",
      "360-degree swivel base",
      "Matching ottoman included"
    ],
    specifications: {
      "Material": "Fabric & Wood",
      "Dimensions": "32\" W x 34\" D x 40\" H",
      "Weight": "45 lbs",
      "Color": "Multiple options available",
      "Warranty": "2 years"
    },
    inStock: true,
    category: "Furniture",
    cancellable: false,
    returnable: false
  },
  2: {
    id: 2,
    name: "Zikra Solid Wood Meera Arm Chair",
    price: 20000,
    originalPrice: 25999,
    brand: "Zikra",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1549497538-303791108f95?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop"
    ],
    rating: 4,
    reviewCount: 85,
    saleTag: "SALE",
    description: "Handcrafted solid wood arm chair with traditional design and modern comfort. Perfect for dining rooms and living spaces.",
    features: [
      "Solid wood construction",
      "Handcrafted details",
      "Comfortable arm rests",
      "Traditional design",
      "Durable finish"
    ],
    specifications: {
      "Material": "Solid Wood",
      "Dimensions": "24\" W x 26\" D x 36\" H",
      "Weight": "35 lbs",
      "Color": "Natural Wood",
      "Warranty": "1 year"
    },
    inStock: true,
    category: "Furniture",
    cancellable: false,
    returnable: false
  },
  3: {
    id: 3,
    name: "Modern L-Shape Sectional Sofa",
    price: 45000,
    originalPrice: 59999,
    brand: "Urban Ladder",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 203,
    saleTag: "SALE",
    description: "Spacious L-shaped sectional sofa with premium upholstery and deep seating for ultimate relaxation.",
    features: [
      "L-shaped design for corner placement",
      "Premium fabric upholstery",
      "Deep seating comfort",
      "Removable cushion covers",
      "Sturdy wooden frame"
    ],
    specifications: {
      "Material": "Fabric & Wood",
      "Dimensions": "96\" W x 68\" D x 34\" H",
      "Weight": "120 lbs",
      "Color": "Gray, Beige, Navy",
      "Warranty": "3 years"
    },
    inStock: true,
    category: "Furniture",
    cancellable: false,
    returnable: true
  },
  4: {
    id: 4,
    name: "Rustic Oak Dining Table Set",
    price: 35000,
    originalPrice: 42999,
    brand: "Zikra",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 156,
    saleTag: "SALE",
    description: "Beautiful rustic oak dining table with 6 chairs, perfect for family gatherings and dinner parties.",
    features: [
      "Solid oak construction",
      "Seats 6 people comfortably",
      "Rustic finish",
      "Includes 6 matching chairs",
      "Easy to clean surface"
    ],
    specifications: {
      "Material": "Solid Oak Wood",
      "Dimensions": "72\" W x 36\" D x 30\" H",
      "Weight": "150 lbs",
      "Color": "Natural Oak",
      "Warranty": "2 years"
    },
    inStock: true,
    category: "Furniture",
    cancellable: false,
    returnable: false
  },
  5: {
    id: 5,
    name: "Samsung Galaxy Z Fold4 5G",
    price: 164999,
    originalPrice: 189999,
    brand: "Samsung",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 342,
    saleTag: "SALE",
    description: "Revolutionary foldable smartphone with cutting-edge technology and stunning display.",
    features: [
      "7.6-inch foldable AMOLED display",
      "Snapdragon 8+ Gen 1 processor",
      "12GB RAM, 256GB storage",
      "Triple rear camera system",
      "All-day battery life"
    ],
    specifications: {
      "OS": "Android 13",
      "RAM": "12 GB",
      "Internal Storage": "256 GB",
      "Display": "7.6 inch Foldable AMOLED",
      "Warranty": "1 year"
    },
    inStock: true,
    category: "Electronics",
    cancellable: true,
    returnable: true
  },
  6: {
    id: 6,
    name: "Apple iPhone 14 Pro Max",
    price: 139900,
    originalPrice: 159900,
    brand: "Apple",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1592286927505-2fd0f2f0b7d1?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 567,
    saleTag: "SALE",
    description: "The ultimate iPhone with Dynamic Island, 48MP camera, and A16 Bionic chip.",
    features: [
      "6.7-inch Super Retina XDR display",
      "A16 Bionic chip",
      "48MP main camera",
      "Dynamic Island",
      "All-day battery life"
    ],
    specifications: {
      "OS": "iOS 16",
      "RAM": "6 GB",
      "Internal Storage": "256 GB",
      "Display": "6.7 inch OLED",
      "Warranty": "1 year"
    },
    inStock: true,
    category: "Electronics",
    cancellable: true,
    returnable: true
  },
  7: {
    id: 7,
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 29990,
    originalPrice: 34990,
    brand: "Sony",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 428,
    saleTag: "SALE",
    description: "Industry-leading noise cancellation with exceptional sound quality and comfort.",
    features: [
      "Industry-leading noise cancellation",
      "30-hour battery life",
      "Premium sound quality",
      "Multipoint connection",
      "Speak-to-chat technology"
    ],
    specifications: {
      "Material": "Premium Plastic & Leather",
      "Dimensions": "7.3\" x 9.9\" x 3.0\"",
      "Weight": "250 grams",
      "Color": "Black, Silver",
      "Warranty": "1 year"
    },
    inStock: true,
    category: "Electronics",
    cancellable: true,
    returnable: true
  },
  8: {
    id: 8,
    name: "LG 55-inch 4K OLED Smart TV",
    price: 89990,
    originalPrice: 109990,
    brand: "LG",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1593359863503-f598b8f3e5e1?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 289,
    saleTag: "SALE",
    description: "Stunning 4K OLED display with perfect blacks and vibrant colors for an immersive viewing experience.",
    features: [
      "55-inch 4K OLED display",
      "Perfect black levels",
      "webOS smart platform",
      "Dolby Vision & Atmos",
      "HDMI 2.1 for gaming"
    ],
    specifications: {
      "Material": "Metal & Plastic",
      "Dimensions": "48.4\" W x 27.9\" H x 1.8\" D",
      "Weight": "41 lbs",
      "Color": "Black",
      "Warranty": "2 years"
    },
    inStock: true,
    category: "Electronics",
    cancellable: false,
    returnable: true
  },
  9: {
    id: 9,
    name: "Wooden King Size Bed Frame",
    price: 28000,
    originalPrice: 35999,
    brand: "Urban Ladder",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=600&h=600&fit=crop"
    ],
    rating: 4,
    reviewCount: 178,
    saleTag: "SALE",
    description: "Elegant king-size bed frame with storage drawers and solid wood construction.",
    features: [
      "King size dimensions",
      "4 storage drawers",
      "Solid wood construction",
      "Modern design",
      "Easy assembly"
    ],
    specifications: {
      "Material": "Solid Wood",
      "Dimensions": "78\" W x 84\" L x 42\" H",
      "Weight": "180 lbs",
      "Color": "Walnut, Oak",
      "Warranty": "3 years"
    },
    inStock: true,
    category: "Furniture",
    cancellable: false,
    returnable: false
  },
  10: {
    id: 10,
    name: "Modern Office Desk with Drawers",
    price: 15000,
    originalPrice: 19999,
    brand: "Zikra",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=600&fit=crop"
    ],
    rating: 4,
    reviewCount: 142,
    saleTag: "SALE",
    description: "Spacious office desk with multiple drawers for organized workspace.",
    features: [
      "Large work surface",
      "3 storage drawers",
      "Cable management system",
      "Scratch-resistant surface",
      "Modern design"
    ],
    specifications: {
      "Material": "Engineered Wood",
      "Dimensions": "60\" W x 30\" D x 30\" H",
      "Weight": "85 lbs",
      "Color": "White, Black, Walnut",
      "Warranty": "1 year"
    },
    inStock: true,
    category: "Furniture",
    cancellable: false,
    returnable: true
  },
  11: {
    id: 11,
    name: "Dell XPS 15 Laptop",
    price: 125000,
    originalPrice: 145000,
    brand: "Dell",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 312,
    saleTag: "SALE",
    description: "Powerful laptop with stunning display and performance for professionals and creators.",
    features: [
      "15.6-inch 4K OLED display",
      "Intel Core i7 processor",
      "16GB RAM, 512GB SSD",
      "NVIDIA GeForce RTX graphics",
      "All-day battery life"
    ],
    specifications: {
      "OS": "Windows 11 Pro",
      "RAM": "16 GB",
      "Internal Storage": "512 GB SSD",
      "Display": "15.6 inch 4K OLED",
      "Warranty": "1 year"
    },
    inStock: true,
    category: "Electronics",
    cancellable: true,
    returnable: true
  },
  12: {
    id: 12,
    name: "Ergonomic Office Chair with Lumbar Support",
    price: 12000,
    originalPrice: 16999,
    brand: "Urban Ladder",
    brandLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=600&fit=crop"
    ],
    rating: 5,
    reviewCount: 267,
    saleTag: "SALE",
    description: "Premium ergonomic office chair with adjustable lumbar support for all-day comfort.",
    features: [
      "Adjustable lumbar support",
      "Breathable mesh back",
      "Height adjustable",
      "360-degree swivel",
      "Padded armrests"
    ],
    specifications: {
      "Material": "Mesh & Metal",
      "Dimensions": "26\" W x 26\" D x 42\" H",
      "Weight": "45 lbs",
      "Color": "Black, Gray",
      "Warranty": "2 years"
    },
    inStock: true,
    category: "Furniture",
    cancellable: false,
    returnable: true
  }
};

// Helper function to format price consistently on server and client
const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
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

export default function ProductViewPage() {
  const params = useParams();
  const productId = params.id as string;
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [zipcode, setZipcode] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Get product data
  const product = productData[parseInt(productId) as keyof typeof productData];

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/products" className="text-orange-500 hover:text-orange-600">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    try {
      const raw = localStorage.getItem("cart") || "[]";
      const cart = JSON.parse(raw);
      cart.push({ 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        qty: quantity,
        image: product.images[0]
      });
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${product.name} added to cart (Quantity: ${quantity})`);
    } catch (e) {
      console.error("addToCart failed", e);
    }
  };

  const handleCheckAvailability = () => {
    if (zipcode) {
      alert(`Checking availability for zipcode: ${zipcode}`);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // In a real app, redirect to checkout
    alert('Redirecting to checkout...');
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    alert(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleCompare = () => {
    alert('Added to compare list');
  };

  const handleShare = (platform: string) => {
    alert(`Sharing on ${platform}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-gray-900">Products</Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Product Images - Vertical Thumbnails on Left */}
            <div className="flex gap-3">
              {/* Thumbnail Images - Vertical Left Side */}
              <div className="flex flex-col space-y-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-16 h-16 rounded border ${
                      selectedImage === index ? 'border-orange-500 border-2' : 'border-gray-300'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover rounded"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="flex-1">
                <div className="relative aspect-square bg-white rounded overflow-hidden">
                  {product.saleTag && (
                    <div className="absolute top-4 right-4 z-10">
                      <div className="bg-red-500 text-white px-3 py-1 rounded text-xs font-bold">
                        {product.saleTag}
                      </div>
                    </div>
                  )}
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                  />
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              {/* Product Title and Subtitle */}
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h1>
                <p className="text-sm text-gray-500">Beige, 12GB RAM, 512GB Storage</p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-gray-900">$ {formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">$ {formatPrice(product.originalPrice)}</span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <StarRating rating={product.rating} />
                <span className="text-sm text-gray-600">( {product.reviewCount} Reviews )</span>
              </div>

              {/* Quantity Selector */}
              <div className="w-32 flex items-center gap-3 py-2 border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Zipcode Checker */}
              <div className="flex">
                <input
                  type="text"
                  value={zipcode}
                  onChange={(e) => setZipcode(e.target.value)}
                  placeholder="Zipcode"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-s-md text-sm"
                />
                <button
                  onClick={handleCheckAvailability}
                  className="px-4 py-2 bg-red-200 text-white rounded-e-md text-sm font-medium hover:bg-red-500 transition-colors"
                >
                  Check Availability
                </button>
              </div>

              {/* Action Buttons Row */}
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="w-32 bg-orange-300 text-white px-2 py-2.5 rounded-full text-sm font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="w-32 bg-pink-300 text-white px-2 py-2.5 rounded-full text-sm font-medium hover:bg-pink-600 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Buy Now
                </button>
                <button
                  onClick={handleCompare}
                  className="w-32 h-10 flex items-center text-blue-300 justify-center border border-blue-300 rounded-full hover:bg-blue-500 hover:text-white"
                >
                  <Repeat className="w-4 h-4" />
                </button>
                <button
                  onClick={handleWishlist}
                  className={`w-32 h-10 flex items-center text- justify-center border rounded-full transition-colors ${
                    isWishlisted
                      ? 'border-pink-500 bg-pink-500 text-white'
                      : 'border-red-300 text-red-300 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-pink-500 text-pink-500' : ''}`} />
                </button>
              </div>

              {/* Policy Badges */}
              <div className="flex gap-4 py-3 border-y border-gray-200 justify-center">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="flex items-center justify-center">
                    <ArchiveX className="w-10 h-10 text-gray-400 text-base" />
                  </div>
                  <span className="text-sm text-gray-700">No Cancellation</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className=" flex items-center justify-center ">
                    <ArchiveX className="w-10 h-10 text-gray-400 text-base" />
                  </div>
                  <span className="text-sm text-gray-700">No Returnable</span>
                </div>
              </div>

              {/* Made In and Brand */}
              <div className="space-y-2 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Made in : <span className="font-medium text-gray-900">South Korea</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Brand :</span>
                  <div className="flex items-center gap-2">
                    <div className="relative w-6 h-6">
                      <Image
                        src={product.brandLogo}
                        alt={product.brand}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-sm font-medium text-pink-500">{product.brand}</span>
                  </div>
                </div>
              </div>

              {/* Social Share Icons */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => handleShare('Twitter')}
                  className="w-8 h-8 flex items-center justify-center bg-sky-500 text-white rounded hover:bg-sky-600 transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleShare('Facebook')}
                  className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleShare('WhatsApp')}
                  className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </button>
                <button
                  onClick={() => handleShare('Pinterest')}
                  className="w-8 h-8 flex items-center justify-center bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0a12 12 0 00-4.37 23.17c-.1-.92-.19-2.33 0-3.33l1.45-6.15s-.37-.74-.37-1.84c0-1.72 1-3 2.24-3 1.06 0 1.57.79 1.57 1.74 0 1.06-.68 2.64-1 4.11-.29 1.21.61 2.2 1.8 2.2 2.16 0 3.83-2.28 3.83-5.57 0-2.91-2.09-4.95-5.08-4.95-3.46 0-5.49 2.6-5.49 5.28 0 1.05.4 2.17.9 2.78a.36.36 0 01.08.35c-.09.38-.3 1.21-.34 1.38-.05.22-.17.27-.4.16-1.51-.7-2.46-2.9-2.46-4.67 0-3.83 2.78-7.35 8-7.35 4.2 0 7.47 3 7.47 7 0 4.18-2.64 7.54-6.3 7.54-1.23 0-2.39-.64-2.79-1.39l-.76 2.9c-.27 1.06-1 2.39-1.49 3.2A12 12 0 1012 0z"/>
                  </svg>
                </button>
                <button
                  onClick={() => handleShare('LinkedIn')}
                  className="w-8 h-8 flex items-center justify-center bg-blue-700 text-white rounded hover:bg-blue-800 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleShare('Google+')}
                  className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.635 10.909v2.619h4.335c-.173 1.125-1.31 3.295-4.335 3.295-2.512 0-4.57-2.082-4.57-4.655 0-2.573 2.058-4.655 4.57-4.655 1.431 0 2.387.609 2.936 1.134l2.07-1.997C11.453 5.434 9.723 4.5 7.635 4.5c-4.142 0-7.5 3.358-7.5 7.5s3.358 7.5 7.5 7.5c4.33 0 7.207-3.044 7.207-7.33 0-.492-.053-.867-.118-1.24H7.635zm16.365 0h-2.182V8.727h-2.182v2.182h-2.182v2.182h2.182v2.182h2.182v-2.182H24v-2.182z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Product Information Tabs */}
          <div className="mt-12">
            <div className="border-b border-gray-200">
              <nav className="flex gap-8">
                {['description', 'reviews', 'faqs'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 border-b-2 font-medium text-sm capitalize transition-colors ${
                      activeTab === tab
                        ? 'border-orange-500 text-orange-500'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab === 'faqs' ? 'FAQs' : tab}
                  </button>
                ))}
              </nav>
            </div>

            <div className="py-6">
              {activeTab === 'description' && (
                <div>
                  <div className="grid grid-cols-2 gap-x-12 gap-y-3 max-w-2xl">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex">
                        <span className="text-sm text-gray-600 w-32">{key}</span>
                        <span className="text-sm text-gray-900 font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="space-y-6">
                    {/* Review Summary */}
                    <div className="bg-gray-50 p-6 rounded-lg inline-block">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl font-bold text-gray-900">{product.rating}.0</div>
                        <div>
                          <StarRating rating={product.rating} />
                          <p className="text-sm text-gray-600 mt-1">{product.reviewCount} reviews</p>
                        </div>
                      </div>
                    </div>

                    {/* Sample Reviews */}
                    <div className="space-y-4">
                      <div className="border-b pb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <StarRating rating={5} />
                          <span className="text-sm text-gray-500">2 days ago</span>
                        </div>
                        <p className="font-medium text-gray-900 mb-1">Excellent quality!</p>
                        <p className="text-gray-600 text-sm">Very comfortable and well-made. Highly recommend this product.</p>
                        <p className="text-sm text-gray-500 mt-2">- John D.</p>
                      </div>
                      
                      <div className="border-b pb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <StarRating rating={4} />
                          <span className="text-sm text-gray-500">1 week ago</span>
                        </div>
                        <p className="font-medium text-gray-900 mb-1">Great value for money</p>
                        <p className="text-gray-600 text-sm">Good product overall. Delivery was quick and packaging was secure.</p>
                        <p className="text-sm text-gray-500 mt-2">- Sarah M.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'faqs' && (
                <div>
                  <div className="space-y-4 max-w-3xl">
                    <div className="border-b pb-4">
                      <h4 className="font-medium text-gray-900 mb-2">What is the warranty period?</h4>
                      <p className="text-gray-600 text-sm">This product comes with a {product.specifications.Warranty} manufacturer warranty covering manufacturing defects.</p>
                    </div>
                    
                    <div className="border-b pb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Is assembly required?</h4>
                      <p className="text-gray-600 text-sm">Minimal assembly is required. All necessary tools and instructions are included in the package.</p>
                    </div>
                    
                    <div className="border-b pb-4">
                      <h4 className="font-medium text-gray-900 mb-2">What is the return policy?</h4>
                      <p className="text-gray-600 text-sm">
                        {product.returnable 
                          ? 'This product can be returned within 30 days of delivery if unused and in original packaging.' 
                          : 'This product is non-returnable. Please check all details before purchasing.'}
                      </p>
                    </div>
                    
                    <div className="border-b pb-4">
                      <h4 className="font-medium text-gray-900 mb-2">How long does delivery take?</h4>
                      <p className="text-gray-600 text-sm">Standard delivery takes 5-7 business days. Express delivery options are available at checkout.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}