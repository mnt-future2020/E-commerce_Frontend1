import Link from 'next/link';
import Image from 'next/image';

export default function VRExperienceSection() {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 rounded-3xl overflow-hidden shadow-2xl">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_70%,rgba(147,51,234,0.2),transparent_50%)]"></div>
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-indigo-600/15 to-purple-600/15 rounded-full blur-3xl"></div>
            
            {/* Animated Elements */}
            <div className="absolute top-6 left-6 w-3 h-3 bg-pink-400 rounded-full animate-bounce"></div>
            <div className="absolute top-8 right-8 w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-6 left-8 w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center p-6 md:p-8">
            {/* Left Content - Compact */}
            <div className="lg:col-span-1 text-white space-y-4">
              <div className="inline-flex items-center px-3 py-1 bg-purple-600/30 backdrop-blur-sm rounded-full border border-purple-500/50">
                <div className="w-5 h-5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-md flex items-center justify-center mr-2">
                  <span className="text-white font-bold text-xs">VR</span>
                </div>
                <span className="text-xs font-medium text-purple-200">VIRTUAL REALITY</span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                <span className="text-white">Virtual Reality</span>
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                  Experience
                </span>
              </h2>
              
              <p className="text-sm text-purple-100 leading-relaxed">
                Experience the extraordinary with our exclusive VR offer. 
                Immerse yourself in limitless adventures.
              </p>

              <Link
                href="/products?category=vr"
                className="inline-flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Explore VR
              </Link>

            </div>

            {/* Center & Right - VR Products */}
            <div className="lg:col-span-2 relative">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {/* VR Headset */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-16 mb-2">
                    <Image
                      src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=150&h=150&fit=crop"
                      alt="VR Headset"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">VR Headset Pro</h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-purple-300 line-through text-xs">$599</span>
                      <span className="text-white font-bold text-sm">$399</span>
                    </div>
                    <div className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      33% OFF
                    </div>
                  </div>
                </div>

                {/* VR Controllers */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-16 mb-2">
                    <Image
                      src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=150&h=150&fit=crop"
                      alt="VR Controllers"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">VR Controllers</h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-purple-300 line-through text-xs">$199</span>
                      <span className="text-white font-bold text-sm">$129</span>
                    </div>
                    <div className="bg-pink-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      35% OFF
                    </div>
                  </div>
                </div>

                {/* VR Accessories */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-16 mb-2">
                    <Image
                      src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=150&h=150&fit=crop"
                      alt="VR Accessories"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-white font-semibold text-xs mb-1">VR Accessories</h3>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-purple-300 line-through text-xs">$99</span>
                      <span className="text-white font-bold text-sm">$69</span>
                    </div>
                    <div className="bg-indigo-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                      30% OFF
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating VR Badge */}
              <div className="absolute -top-2 -right-2 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                <div className="text-center">
                  <div className="text-white font-bold text-xs">VR</div>
                  <div className="text-white font-black text-xs">SALE</div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Bottom Info */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3">
            <div className="flex items-center justify-between text-white text-xs">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>4K Resolution</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span>360° Tracking</span>
                </div>
              </div>
              <div className="text-purple-200">Order Now Via Online Store</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}