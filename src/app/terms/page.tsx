import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                Last updated: March 2024
              </p>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-600">
                  By accessing and using eShop (&quot;the Service&quot;), you accept and agree to be bound by the terms 
                  and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Use License</h2>
                <div className="text-gray-600 space-y-4">
                  <p>
                    Permission is granted to temporarily download one copy of the materials on eShop&apos;s website for personal, 
                    non-commercial transitory viewing only.
                  </p>
                  <p>This license shall automatically terminate if you violate any of these restrictions and may be terminated by eShop at any time.</p>
                </div>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Product Information</h2>
                <div className="text-gray-600 space-y-4">
                  <p>
                    We strive to provide accurate product information, including descriptions, prices, and availability. 
                    However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free.
                  </p>
                  <p>
                    Prices for our products are subject to change without notice. We reserve the right at any time to modify 
                    or discontinue the Service (or any part or content thereof) without notice at any time.
                  </p>
                </div>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Account Terms</h2>
                <div className="text-gray-600 space-y-4">
                  <p>
                    When you create an account with us, you must provide information that is accurate, complete, and current at all times.
                  </p>
                  <p>
                    You are responsible for safeguarding the password and for all activities that occur under your account.
                  </p>
                </div>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Payment Terms</h2>
                <div className="text-gray-600 space-y-4">
                  <p>
                    We accept various forms of payment including credit cards, debit cards, and digital payment methods.
                  </p>
                  <p>
                    All payments are processed securely through encrypted connections. We do not store your payment information on our servers.
                  </p>
                </div>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Privacy Policy</h2>
                <p className="text-gray-600">
                  Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information 
                  when you use our Service.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Limitation of Liability</h2>
                <p className="text-gray-600">
                  In no event shall eShop or its suppliers be liable for any damages (including, without limitation, damages for 
                  loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials 
                  on eShop&apos;s website.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Governing Law</h2>
                <p className="text-gray-600">
                  These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction 
                  in which eShop operates.
                </p>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Contact Information</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-600 mb-2">
                    If you have any questions about these Terms & Conditions, please contact us:
                  </p>
                  <p className="text-gray-600 mb-2">
                    <strong>Email:</strong> eshop@gmail.com
                  </p>
                  <p className="text-gray-600 mb-2">
                    <strong>Phone:</strong> 1234567890
                  </p>
                  <p className="text-gray-600">
                    <strong>Address:</strong> Times Square Empire, WitTram, Mirzapur, Sector - Bhuj, Kutch, Gujarat - 370001
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}