import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';

const blogPosts = [
  {
    id: 1,
    title: "Which field hockey stick...",
    excerpt: "Beginner field hockey players should choose a stick with...",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
    date: "29-Dec-2022",
    category: "Sports"
  },
  {
    id: 2,
    title: "After Match Football Care...",
    excerpt: "Unless you are at a professional football club, taking good...",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
    date: "29-Dec-2022",
    category: "Sports"
  },
  {
    id: 3,
    title: "The Daileigh...",
    excerpt: "The Daileigh's Ashleigh Hutchinson wants her readers...",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=250&fit=crop",
    date: "29-Dec-2022",
    category: "Fashion"
  },
  {
    id: 4,
    title: "Smart Home Technology Trends",
    excerpt: "Explore the latest trends in smart home technology and how they can make your life easier.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
    date: "28-Dec-2022",
    category: "Technology"
  },
  {
    id: 5,
    title: "Gaming Setup Essentials",
    excerpt: "Build the perfect gaming setup with these essential components and accessories.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
    date: "27-Dec-2022",
    category: "Gaming"
  },
  {
    id: 6,
    title: "Sustainable Living Tips",
    excerpt: "Learn practical tips for living a more sustainable and eco-friendly lifestyle.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=250&fit=crop",
    date: "26-Dec-2022",
    category: "Lifestyle"
  }
];

const categories = ["All", "Sports", "Fashion", "Technology", "Gaming", "Lifestyle"];

export default function BlogPage() {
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
            <span className="text-gray-900">Blogs</span>
          </nav>
        </div>
      </div>
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Row */}
          <div className="flex flex-col md:flex-row gap-8 mb-8 items-center">
            {/* Category Filter (placeholder inside select) */}
            <div className="flex-1 max-w-sm">
              <div className="relative">
                <select defaultValue="" className="w-full appearance-none shadow-sm rounded-md px-3 py-3 pr-8 bg-white">
                  <option value="" disabled className='text-gray-200'>Select Category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Search Blog */}
            <div className="flex-1 max-w-sm">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search Blog"
                  className="w-full rounded-md px-3 py-3 pr-10 shadow-sm"
                />
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Show Count */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 whitespace-nowrap">Show:</span>
              <select className="px-3 py-2 text-sm">
                <option value={12}>12</option>
                <option value={24}>24</option>
                <option value={48}>48</option>
              </select>
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
                <div className="relative h-48 rounded-t-lg overflow-hidden bg-gray-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover w-full h-full"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h2>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {post.date}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}