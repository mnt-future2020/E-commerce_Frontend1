import Link from 'next/link';
import Image from 'next/image';

export default function BlackFridayBanner() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-black via-red-900 to-orange-900 rounded-3xl overflow-hidden shadow-2xl">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_70%,rgba(239,68,68,0.2),transparent_50%)]"></div>
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-orange-600/15 to-yellow-600/15 rounded-full blur-3xl"></div>
            
            {/* Animated Elements */}
            <div className="absolute top-6 left-6 w-3 h-3 bg-yellow-400 rounded-full animate-bounce"></div>
            <div className="absolute top-8 right-8 w-2 h-2 bg-red-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-6 left-8 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center p-6 md:p-8">
            {/* Left Content - Compact */}
            <div className="lg:col-span-1 text-white space-y-4">
              <div className="inline-flex items-center px-3 py-1 bg-red-600/30 backdrop-blur-sm rounded-full border border-red-500/50">
                <span className="text-xs font-medium text-red-200">🔥 BLACK FRIDAY</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black leading-tight">
                <span className="text-white">UP TO</span>
                <span className="block bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  70% OFF
                </span>
              </h2>
              
              <p className="text-sm text-red-100 leading-relaxed">
                Biggest sale of the year! Limited time deals across all categories.
              </p>

              {/* Compact Countdown */}
              {/* <div className="bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-red-500/30">
                <p className="text-red-200 text-xs mb-2">Sale ends in:</p>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { value: '02', label: 'Days' },
                    { value: '14', label: 'Hrs' },
                    { value: '35', label: 'Min' },
                    { value: '42', label: 'Sec' }
                  ].map((time, index) => (
                    <div key={index} className="bg-red-600/20 rounded-lg p-2">
                      <div className="text-lg font-bold text-white">{time.value}</div>
                      <div className="text-xs text-red-200">{time.label}</div>
                    </div>
                  ))}
                </div>
              </div> */}

              {/* Compact CTA */}
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:from-red-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                SHOP NOW
              </Link>
            </div>

            {/* Center - Product Showcase */}
            <div className="lg:col-span-2 relative">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Product 1 - Headphones */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop"
                      alt="Premium Headphones"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">Headphones</h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-red-300 line-through text-xs">$299</span>
                      <span className="text-white font-bold text-sm">$149</span>
                    </div>
                    <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      50% OFF
                    </div>
                  </div>
                </div>

                {/* Product 2 - Smartphone */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=150&h=150&fit=crop"
                      alt="Latest Smartphone"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">Smartphone</h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-red-300 line-through text-xs">$999</span>
                      <span className="text-white font-bold text-sm">$599</span>
                    </div>
                    <div className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      40% OFF
                    </div>
                  </div>
                </div>

                {/* Product 3 - Laptop */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=150&h=150&fit=crop"
                      alt="Gaming Laptop"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">Laptop</h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-red-300 line-through text-xs">$1999</span>
                      <span className="text-white font-bold text-sm">$1199</span>
                    </div>
                    <div className="bg-yellow-500 text-black text-xs px-2 py-1 rounded-full mt-1">
                      40% OFF
                    </div>
                  </div>
                </div>

                {/* Product 4 - Smart Watch */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop"
                      alt="Smart Watch"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">Watch</h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-red-300 line-through text-xs">$499</span>
                      <span className="text-white font-bold text-sm">$299</span>
                    </div>
                    <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      40% OFF
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Sale Badge */}
              <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                <div className="text-center">
                  <div className="text-white font-bold text-xs">UP TO</div>
                  <div className="text-white font-black text-sm">70%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Bottom Banner */}
          <div className="bg-gradient-to-r from-red-600 to-orange-600 p-3">
            <div className="flex items-center justify-center space-x-6 text-white text-xs">
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>30-Day Returns</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>📞 323-517-4946</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}