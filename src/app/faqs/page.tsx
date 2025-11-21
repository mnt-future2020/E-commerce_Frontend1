"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

const faqData = [
  {
    id: 1,
    category: "Orders & Shipping",
    questions: [
      {
        question: "How long does shipping take?",
        answer: "Standard shipping typically takes 3-5 business days. Express shipping is available for 1-2 business days delivery. International shipping may take 7-14 business days depending on the destination."
      },
      {
        question: "Can I track my order?",
        answer: "Yes! Once your order ships, you'll receive a tracking number via email. You can use this number to track your package on our website or the carrier's website."
      },
      {
        question: "What are the shipping costs?",
        answer: "Shipping costs vary based on your location and chosen shipping method. Standard shipping is free for orders over $50. Express shipping rates start at $9.99."
      },
      {
        question: "Can I change or cancel my order?",
        answer: "You can modify or cancel your order within 1 hour of placing it. After that, please contact our customer service team and we'll do our best to help."
      }
    ]
  },
  {
    id: 2,
    category: "Returns & Refunds",
    questions: [
      {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for most items. Products must be in original condition with tags attached. Some items like personalized products or perishables cannot be returned."
      },
      {
        question: "How do I return an item?",
        answer: "To return an item, log into your account, go to 'My Orders', select the item you want to return, and follow the return instructions. We'll provide a prepaid return label."
      },
      {
        question: "When will I receive my refund?",
        answer: "Refunds are processed within 3-5 business days after we receive your returned item. The refund will appear on your original payment method within 5-10 business days."
      },
      {
        question: "Can I exchange an item instead of returning it?",
        answer: "Yes! You can exchange items for a different size or color. The exchange process is similar to returns, and we'll send the new item once we receive the original."
      }
    ]
  },
  {
    id: 3,
    category: "Payment & Pricing",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers for larger orders."
      },
      {
        question: "Is my payment information secure?",
        answer: "Absolutely! We use SSL encryption and comply with PCI DSS standards to ensure your payment information is completely secure. We never store your full credit card details."
      },
      {
        question: "Do you offer price matching?",
        answer: "Yes, we offer price matching for identical products from authorized retailers. Contact our customer service with the competitor's price and we'll match it."
      },
      {
        question: "Are there any hidden fees?",
        answer: "No hidden fees! The price you see at checkout is the final price, including all taxes and fees. Shipping costs are clearly displayed before you complete your purchase."
      }
    ]
  },
  {
    id: 4,
    category: "Account & Technical",
    questions: [
      {
        question: "How do I create an account?",
        answer: "Click 'Sign Up' at the top of any page, enter your email and create a password. You can also sign up using your Google or Facebook account for faster registration."
      },
      {
        question: "I forgot my password. What should I do?",
        answer: "Click 'Forgot Password' on the login page, enter your email address, and we'll send you a reset link. Check your spam folder if you don't see the email within a few minutes."
      },
      {
        question: "Why is the website running slowly?",
        answer: "This could be due to high traffic or your internet connection. Try refreshing the page, clearing your browser cache, or using a different browser. Contact us if the problem persists."
      },
      {
        question: "Can I save items for later?",
        answer: "Yes! You can add items to your wishlist by clicking the heart icon on any product. You can view your saved items anytime by logging into your account."
      }
    ]
  },
  {
    id: 5,
    category: "Products & Services",
    questions: [
      {
        question: "Are your products authentic?",
        answer: "Yes, all our products are 100% authentic and sourced directly from authorized manufacturers and distributors. We guarantee the authenticity of every item we sell."
      },
      {
        question: "Do you offer warranties on products?",
        answer: "Most products come with manufacturer warranties. Extended warranty options are available for electronics and appliances. Warranty details are listed on each product page."
      },
      {
        question: "Can I get product recommendations?",
        answer: "Absolutely! Our customer service team can help you find the perfect product based on your needs. You can also use our product comparison tools and customer reviews."
      },
      {
        question: "Do you offer bulk or wholesale pricing?",
        answer: "Yes, we offer special pricing for bulk orders and wholesale customers. Contact our business sales team for custom quotes and volume discounts."
      }
    ]
  }
];

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState(faqData[0].id);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const activeCategoryData = faqData.find(cat => cat.id === activeCategory);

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
            <span className="text-gray-900">FAQs</span>
          </nav>
        </div>
      </div>
      
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600">Find answers to common questions about our products and services</p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Categories Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                <nav className="space-y-2">
                  {faqData.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        activeCategory === category.id
                          ? 'bg-orange-100 text-orange-700 font-medium'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {category.category}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* FAQ Content */}
            <div className="lg:w-3/4">
              <div className="bg-white rounded-lg shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {activeCategoryData?.category}
                </h2>
                
                <div className="space-y-4">
                  {activeCategoryData?.questions.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg">
                      <button
                        onClick={() => toggleQuestion(index)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-medium text-gray-900">{faq.question}</span>
                        <svg
                          className={`w-5 h-5 text-gray-500 transition-transform ${
                            openQuestion === index ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      {openQuestion === index && (
                        <div className="px-6 pb-4">
                          <div className="pt-2 border-t border-gray-100">
                            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-16 bg-white rounded-lg shadow-sm p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h3>
            <p className="text-gray-600 mb-6">
              Can't find the answer you're looking for? Our customer support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Contact Support
              </Link>
              <a
                href="mailto:support@shophub.com"
                className="border border-orange-500 text-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}