import PageLayout from '../components/PageLayout';
import { Mail, Phone, MapPin, MessageSquare, HelpCircle } from 'lucide-react';

const Contact = () => {
  const faqs = [/* ... FAQs array remains the same ... */];

  return (
    <PageLayout
      title="Contact Us"
      description="Get in touch with our team"
    >
      <div className="py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
              <form className="space-y-6">
                {/* Form fields remain the same, just updating button color */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-yellow-500 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-yellow-600 transition-all transform hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information and FAQs */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-yellow-500 to-green-600 rounded-xl shadow-lg p-8 text-white border-4 border-white">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                {/* Contact info content remains the same */}
              </div>

              {/* FAQs */}
              <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-red-500">
                <div className="flex items-center mb-6">
                  <HelpCircle className="h-6 w-6 text-red-600 mr-2" />
                  <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                </div>
                {/* FAQs content remains the same with updated hover colors */}
                <div className="mt-6 text-center">
                  <a href="/docs" className="text-red-600 hover:text-red-700 font-semibold">
                    View all FAQs
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Support Channels */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center border-l-4 border-green-500 transform hover:-translate-y-1 transition-all duration-300">
              <MessageSquare className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community Support</h3>
              <p className="text-gray-600 mb-4">Get help from our active community members</p>
              <a href="#" className="text-green-600 hover:text-green-700 font-semibold">
                Join Forum →
              </a>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center border-l-4 border-yellow-500 transform hover:-translate-y-1 transition-all duration-300">
              <Mail className="h-8 w-8 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email Support</h3>
              <p className="text-gray-600 mb-4">Direct support for technical issues</p>
              <a href="mailto:support@impilo.health" className="text-yellow-600 hover:text-yellow-700 font-semibold">
                Email Us →
              </a>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center border-l-4 border-red-500 transform hover:-translate-y-1 transition-all duration-300">
              <HelpCircle className="h-8 w-8 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Documentation</h3>
              <p className="text-gray-600 mb-4">Find answers in our detailed docs</p>
              <a href="/docs" className="text-red-600 hover:text-red-700 font-semibold">
                View Docs →
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Contact;