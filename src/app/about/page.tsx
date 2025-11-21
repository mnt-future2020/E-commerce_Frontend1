import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 rounded-full mb-6">
              <span className="text-sm font-medium text-orange-800">
                🏪 ABOUT US
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                {" "}
                eShop
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted premium online shopping destination, delivering
              quality products and exceptional experiences since 2024.
            </p>
          </div>

          {/* Main Content Cards */}
          <div className="space-y-8">
            {/* Our Story Card */}
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Founded in 2024, eShop was created with a simple yet powerful
                mission: to provide customers with premium-quality products at
                competitive prices, backed by exceptional customer service. We
                believe that online shopping should be easy, secure, and
                enjoyable for everyone. Our journey began with a vision to
                bridge the gap between quality and affordability, creating a
                platform where customers can discover amazing products with
                confidence.
              </p>
            </div>

            {/* What We Offer Card */}
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">
                  What We Offer
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    icon: "🎯",
                    title: "Curated Selection",
                    desc: "Carefully selected products across multiple categories",
                  },
                  {
                    icon: "💰",
                    title: "Competitive Pricing",
                    desc: "Best prices with regular sales and exclusive promotions",
                  },
                  {
                    icon: "🚚",
                    title: "Fast Shipping",
                    desc: "Quick and reliable delivery with real-time tracking",
                  },
                  {
                    icon: "🔄",
                    title: "Easy Returns",
                    desc: "Hassle-free 30-day return policy for peace of mind",
                  },
                  {
                    icon: "🛡️",
                    title: "Secure Shopping",
                    desc: "Advanced security measures to protect your data",
                  },
                  {
                    icon: "💬",
                    title: "24/7 Support",
                    desc: "Round-the-clock customer service for any questions",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 bg-gray-50 rounded-2xl"
                  >
                    <div className="text-2xl">{feature.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Values Card */}
            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Our Core Values
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center group">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-10 h-10 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Premium Quality
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We source only the finest products from trusted suppliers
                    worldwide, ensuring every item meets our high standards.
                  </p>
                </div>

                <div className="text-center group">
                  <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-10 h-10 text-green-600"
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
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Lightning Speed
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Fast order processing and express shipping options to get
                    your purchases delivered as quickly as possible.
                  </p>
                </div>

                <div className="text-center group">
                  <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-10 h-10 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Customer Care
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We genuinely care about every customer's experience and go
                    above and beyond to ensure complete satisfaction.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl shadow-lg p-8 md:p-12 text-white">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">
                  eShop by the Numbers
                </h2>
                <p className="text-orange-100 text-lg">
                  Our achievements speak for themselves
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                  { number: "50K+", label: "Happy Customers" },
                  { number: "10K+", label: "Products Sold" },
                  { number: "99.9%", label: "Uptime" },
                  { number: "24/7", label: "Support Available" },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6"
                  >
                    <div className="text-3xl md:text-4xl font-bold mb-2">
                      {stat.number}
                    </div>
                    <div className="text-orange-100 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <FAQSection />
      <Footer />
    </div>
  );
}
