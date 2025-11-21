import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Return & Shipping Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Return Policy</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    At eShop, we want you to be completely satisfied with your purchase. If you&apos;re not happy with your order, 
                    you can return it within 30 days of delivery for a full refund or exchange.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Return Conditions:</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Items must be in original condition with all tags attached</li>
                    <li>Electronics must include all original accessories and packaging</li>
                    <li>Personalized or customized items cannot be returned</li>
                    <li>Perishable goods and intimate items are not eligible for return</li>
                  </ul>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Return Process:</h3>
                  <ol className="list-decimal pl-6 space-y-2">
                    <li>Contact our customer service team at eshop@gmail.com</li>
                    <li>Provide your order number and reason for return</li>
                    <li>Receive a return authorization and shipping label</li>
                    <li>Package items securely and ship using provided label</li>
                    <li>Refund will be processed within 5-7 business days after we receive your return</li>
                  </ol>
                </div>
              </section>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Policy</h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Shipping Options:</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Standard Shipping:</strong> 5-7 business days - Free on orders over $50</li>
                    <li><strong>Express Shipping:</strong> 2-3 business days - $9.99</li>
                    <li><strong>Overnight Shipping:</strong> 1 business day - $19.99</li>
                  </ul>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Processing Time:</h3>
                  <p>
                    Orders are typically processed within 1-2 business days. You will receive a tracking number 
                    via email once your order has shipped.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">International Shipping:</h3>
                  <p>
                    We currently ship to select international destinations. International shipping costs and 
                    delivery times vary by location. Customers are responsible for any customs duties or taxes.
                  </p>
                </div>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-600 mb-2">
                    <strong>Customer Service:</strong> 1234567890
                  </p>
                  <p className="text-gray-600 mb-2">
                    <strong>Email:</strong> eshop@gmail.com
                  </p>
                  <p className="text-gray-600">
                    <strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM EST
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