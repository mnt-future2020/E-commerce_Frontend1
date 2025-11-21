import Link from "next/link";
import Image from "next/image";

export default function GamingCashbackBanner() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 rounded-3xl overflow-hidden shadow-2xl">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.2),transparent_50%)]"></div>
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-indigo-600/15 to-purple-600/15 rounded-full blur-3xl"></div>

            {/* Animated Gaming Elements */}
            <div className="absolute top-6 left-6 w-3 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
            <div className="absolute top-8 right-8 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-6 left-8 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center p-6 md:p-8">
            {/* Left Content - Compact */}
            <div className="lg:col-span-1 text-white space-y-4">
              <div className="inline-flex items-center px-3 py-1 bg-blue-600/30 backdrop-blur-sm rounded-full border border-blue-500/50">
                <span className="text-xs font-medium text-blue-200">
                  🎮 GAMING CASHBACK
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black leading-tight">
                <span className="text-white">GET</span>
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  10% BACK
                </span>
              </h2>

              <p className="text-sm text-blue-100 leading-relaxed">
                Cashback on all gaming gear! Professional games, accessories,
                and more.
              </p>

              {/* Compact CTA */}
              <Link
                href="/products?category=gaming"
                className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M19 10a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                GAME ON
              </Link>
            </div>

            {/* Center - Gaming Product Showcase */}
            <div className="lg:col-span-2 relative">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Product 1 - Gaming Headset */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1599669454699-248893623440?w=150&h=150&fit=crop"
                      alt="Gaming Headset"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">
                      Gaming Headset
                    </h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-blue-300 line-through text-xs">
                        $199
                      </span>
                      <span className="text-white font-bold text-sm">$149</span>
                    </div>
                    <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      10% BACK
                    </div>
                  </div>
                </div>

                {/* Product 2 - Gaming Mouse */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1527814050087-3793815479db?w=150&h=150&fit=crop"
                      alt="Gaming Mouse"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">
                      Gaming Mouse
                    </h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-blue-300 line-through text-xs">
                        $89
                      </span>
                      <span className="text-white font-bold text-sm">$69</span>
                    </div>
                    <div className="bg-cyan-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      10% BACK
                    </div>
                  </div>
                </div>

                {/* Product 3 - Gaming Keyboard */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=150&h=150&fit=crop"
                      alt="Gaming Keyboard"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">
                      Keyboard
                    </h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-blue-300 line-through text-xs">
                        $159
                      </span>
                      <span className="text-white font-bold text-sm">$119</span>
                    </div>
                    <div className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      10% BACK
                    </div>
                  </div>
                </div>

                {/* Product 4 - Gaming Controller */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-20 mb-3">
                    <Image
                      src="https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=150&h=150&fit=crop"
                      alt="Gaming Controller"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">
                      Controller
                    </h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-blue-300 line-through text-xs">
                        $79
                      </span>
                      <span className="text-white font-bold text-sm">$59</span>
                    </div>
                    <div className="bg-indigo-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      10% BACK
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Gaming Badge */}
              <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                <div className="text-center">
                  <div className="text-white font-bold text-xs">GET</div>
                  <div className="text-white font-black text-sm">10%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Bottom Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3">
            <div className="flex items-center justify-center space-x-6 text-white text-xs">
              <div className="flex items-center space-x-1">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M19 10a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Pro Gaming Gear</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  />
                </svg>
                <span>Instant Cashback</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>🎮 Join 1M+ Gamers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
