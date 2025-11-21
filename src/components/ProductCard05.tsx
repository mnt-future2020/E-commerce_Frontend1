"use client"

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Eye, Shuffle, ShoppingCart } from 'lucide-react'
import type { Product } from '../types'

type Props = {
  product: Product
  badgeText?: string
  imageSizeClass?: string
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const full = Math.round(rating)
  return (
    <div className="flex items-center justify-center text-yellow-400 text-sm mt-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < full ? 'text-yellow-400' : 'text-gray-300'}>★</span>
      ))}
    </div>
  )
}

export default function ProductCard05({ product, badgeText, imageSizeClass = 'h-48' }: Props) {
  const handleAddToCart = () => {
    try {
      const raw = localStorage.getItem('cart') || '[]'
      const cart = JSON.parse(raw)
      cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 })
      localStorage.setItem('cart', JSON.stringify(cart))
      // lightweight UX feedback
      // eslint-disable-next-line no-alert
      alert(`${product.name} added to cart`)
    } catch (e) {
      // fallback: log the error
      // eslint-disable-next-line no-console
      console.error('addToCart failed', e)
    }
  }

  return (
    <div className="group relative bg-white rounded-lg p-4">
      {/* badge */}
      {badgeText && (
        <div className="absolute -top-2 left-3 z-40 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full ring-2 ring-white shadow">
          {badgeText}
        </div>
      )}

      {/* image */}
      <div className={`relative overflow-hidden rounded-md flex items-center justify-center bg-gray-50 ${imageSizeClass}`}>
        {/* clickable area covers the image */}
        <Link href={`/product/${product.id}`} className="absolute inset-0 z-0" aria-label={product.name}>
          <Image 
            src={product.image} 
            alt={product.name} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-300 z-0" 
            sizes="(max-width: 640px) 50vw, 33vw" 
          />
        </Link>

        {/* Add to cart text button slides up from bottom on hover */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 z-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 bg-gray-500 text-white w-full py-4 rounded-b-md text-sm"
        >
          Add to cart
        </button>
      </div>

      {/* hover icons - vertical slide from top-right */}
      <div className="absolute top-3 right-3 flex flex-col items-center gap-2">
        <button 
          aria-label="Add to wishlist" 
          title="Wishlist" 
          className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 delay-150"
        >
          <Heart className="w-4 h-4 text-gray-500" />
        </button>
        <button 
          aria-label="Quick view" 
          title="Quick view" 
          className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 delay-100"
        >
          <Eye className="w-4 h-4 text-gray-500" />
        </button>
        <button 
          aria-label="Compare" 
          title="Compare" 
          className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 delay-50"
        >
          <Shuffle className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* meta */}
      <div className="mt-3 text-center">
        <StarRating rating={product.rating} />
        <h3 className="mt-2 text-sm font-medium text-gray-800 truncate">{product.name}</h3>
        <div className="mt-2 flex items-center justify-center gap-2">
          <div className="text-lg font-semibold text-gray-900">${product.price.toFixed(2)}</div>
          {!product.inStock && <div className="text-xs text-red-500">Out of stock</div>}
        </div>
      </div>

      {/* bottom button removed — Add to cart is available in the hover icons at top-right */}
    </div>
  )
}
