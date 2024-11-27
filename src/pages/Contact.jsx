import PageLayout from '../components/PageLayout';
import { Mail, Phone, MapPin, MessageSquare, HelpCircle } from 'lucide-react';

const Contact = () => {
  const faqs = [
    {
      question: "How can I get started?",
      answer: "Visit our documentation page and follow our quick start guide to begin implementing Impilo EHR in your facility."
    },
    {
      question: "Is technical support available?",
      answer: "Yes, we provide technical support through our community forums and dedicated support team."
    },
    {
      question: "How can I contribute?",
      answer: "Join our community on GitHub and check our contribution guidelines to start contributing."
    }
  ];

  return (
    <PageLayout
      title="Contact Us"
      description="Get in touch with our team"
    >
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600">
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Message</label>
                  <textarea
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600"
                    rows="5"
                    placeholder="Your message"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information and FAQs */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-xl shadow-lg p-8 text-white">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Address</h3>
                      <p>Ministry of Health and Child Care</p>
                      <p>Harare, Zimbabwe</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p>+263 XXX XXX XXX</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p>support@impilo.health</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQs */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center mb-6">
                  <HelpCircle className="h-6 w-6 text-green-600 mr-2" />
                  <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                      <h3 className="font-semibold mb-2">{faq.question}</h3>
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <a href="/docs" className="text-green-600 hover:text-green-700 font-semibold">
                    View all FAQs
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Support Channels */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <MessageSquare className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community Support</h3>
              <p className="text-gray-600 mb-4">Get help from our active community members</p>
              <a href="#" className="text-green-600 hover:text-green-700 font-semibold">
                Join Forum →
              </a>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Mail className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email Support</h3>
              <p className="text-gray-600 mb-4">Direct support for technical issues</p>
              <a href="mailto:support@impilo.health" className="text-green-600 hover:text-green-700 font-semibold">
                Email Us →
              </a>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <HelpCircle className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Documentation</h3>
              <p className="text-gray-600 mb-4">Find answers in our detailed docs</p>
              <a href="/docs" className="text-green-600 hover:text-green-700 font-semibold">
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