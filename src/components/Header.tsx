"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Search,
  BarChart3,
  ShoppingCart,
  X,
  ChevronDown,
  Menu,
  Smartphone,
  Play,
  ArrowRightLeft,
} from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest(".language-dropdown")) {
        setIsLanguageOpen(false);
      }
      if (
        !target.closest(".cart-sidebar") &&
        !target.closest(".cart-trigger")
      ) {
        setIsCartOpen(false);
      }
    };

    if (isMounted) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [isMounted]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-orange-50/100 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            {/* Left Side - App Store Icons */}
            <div className="flex items-center space-x-3">
              <Link
                href="#"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-8 backdrop-blur-sm px-3 py-1 rounded-md transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11"/>
                </svg>
              </Link>
              <Link
                href="#"
                className="flex items-center space-x-2 text-green-600 hover:text-green-800 backdrop-blur-sm px-3 py-1  transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
              </Link>
            </div>

            {/* Right Side - Language & Auth */}
            <div className="flex items-center space-x-4">
              {/* Language Dropdown */}
              <div className="relative language-dropdown">
                <button
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  className="flex items-center space-x-1 text-orange-600 hover:text-orange-800"
                >
                  <span>EN</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {isMounted && isLanguageOpen && (
                  <div className="absolute right-0 mt-1 w-20 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                    <button
                      onClick={() => setIsLanguageOpen(false)}
                      className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      EN
                    </button>
                    <button
                      onClick={() => setIsLanguageOpen(false)}
                      className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      ES
                    </button>
                    <button
                      onClick={() => setIsLanguageOpen(false)}
                      className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      FR
                    </button>
                  </div>
                )}
              </div>

              {/* Login/Register */}
              <div className="flex items-center space-x-2">
                <Link
                  href="/login"
                  className="text-orange-600 hover:text-orange-500 transition-colors"
                >
                  Login
                </Link>
                <span className="text-orange-400">/</span>
                <Link
                  href="/register"
                  className="text-orange-600 hover:text-orange-500 transition-colors"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">e</span>
                </div>
                <span className="text-2xl font-bold text-gray-800">eShop</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-orange-500 transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-orange-500 transition-colors font-medium"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-orange-500 transition-colors font-medium"
              >
                Contact Us
              </Link>
              <Link
                href="/faqs"
                className="text-gray-700 hover:text-orange-500 transition-colors font-medium"
              >
                FAQs
              </Link>
              <Link
                href="/blog"
                className="text-gray-700 hover:text-orange-500 transition-colors font-medium"
              >
                Blogs
              </Link>
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-2">
              {/* Search Icon */}
              <Link
                href="/search"
                className="p-2 text-gray-600 hover:text-orange-500 transition-colors"
              >
                <Search className="w-5 h-5" />
              </Link>

              {/* Compare Icon */}
              <Link
                href="/compare"
                className="p-2 text-gray-600 hover:text-orange-500 transition-colors"
              >
                <ArrowRightLeft className="w-5 h-5" />
              </Link>

              {/* Cart Icon */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="cart-trigger relative p-2 text-gray-600 hover:text-orange-500 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center text-[10px]">
                  0
                </span>
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-orange-500"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMounted && isMenuOpen && (
            <div className="md:hidden py-4">
              <nav className="flex flex-col space-y-2">
                <Link
                  href="/"
                  className="text-gray-600 hover:text-orange-500 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-orange-500 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-orange-500 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </Link>
                <Link
                  href="/#faqs"
                  className="text-gray-600 hover:text-orange-500 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  FAQs
                </Link>
                <Link
                  href="/blog"
                  className="text-gray-600 hover:text-orange-500 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Blogs
                </Link>
                <div className="pt-2">
                  <div className="text-sm text-orange-500 py-2">
                    👋 Hello Admin
                  </div>
                  <div className="flex items-center space-x-2 py-2">
                    <Link
                      href="/login"
                      className="text-gray-600 hover:text-orange-500"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <span className="text-gray-400">/</span>
                    <Link
                      href="/register"
                      className="text-gray-600 hover:text-orange-500"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>

      {/* Cart Sidebar */}
      {isMounted && isCartOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={() => setIsCartOpen(false)}
          ></div>

          {/* Cart Sidebar */}
          <div className="cart-sidebar fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 transform transition-transform duration-300">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  Shopping Cart
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Cart Content */}
              <div className="flex-1 flex flex-col items-center justify-center p-6">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-600 mb-8">
                    Your Cart Is Empty
                  </h3>

                  {/* Empty Cart Illustration */}
                  <div className="mb-8">
                    <ShoppingCart
                      className="w-32 h-32 mx-auto text-gray-300"
                      strokeWidth={1}
                    />
                  </div>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="p-6  space-y-3">
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full bg-gradient-to-r from-orange-400 to-red-500 text-white py-3 px-6 rounded-full font-medium hover:from-orange-500 hover:to-red-600 transition-all duration-200"
                >
                  Return To Shop
                </button>
                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full bg-orange-100 text-orange-600 py-3 px-6 rounded-full font-medium text-center hover:bg-orange-200 transition-colors"
                >
                  🛒 View Cart
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
