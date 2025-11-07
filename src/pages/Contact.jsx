import PageLayout from "../components/PageLayout";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import SEO from "../components/SEO";

const Contact = () => {
  return (
    <PageLayout title="Contact Us" description="Get in touch with our team">
      <SEO
        title="Contact Impilo - Get in Touch | MoHCC"
        description="Contact the Impilo team at Ministry of Health and Child Care, Zimbabwe. Get support, ask questions, or learn more about our healthcare solutions. Located in Harare, Zimbabwe."
        keywords="contact Impilo, MoHCC contact, healthcare support, Zimbabwe healthcare contact, Impilo support, healthcare inquiries"
        canonical="/contact"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Impilo",
          "description": "Contact information for Impilo Healthcare Ecosystem",
          "mainEntity": {
            "@type": "Organization",
            "name": "Ministry of Health and Child Care, Zimbabwe",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Kaguvi Building, 4th Floor, Central Avenue",
              "addressLocality": "Harare",
              "addressCountry": "ZW"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+263-4-798555",
              "contactType": "Customer Service",
              "email": "pr@mohcc.gov.zw"
            }
          }
        }}
      />
      <div className="py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            {/* <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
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
                  className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-all transform hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            </div> */}

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-yellow-500 to-green-600 rounded-xl shadow-lg p-8 text-white border-4 border-white">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Address</h3>
                      <p>Kaguvi Building, 4th Floor</p>
                      <p>Central Avenue, Harare</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p>+263 4 798555/60</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p>pr@mohcc.gov.zw</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Support Channels */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center border-l-4 border-green-500 transform hover:-translate-y-1 transition-all duration-300">
              <MessageSquare className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community Support</h3>
              <p className="text-gray-600 mb-4">
                Get help from our active community members
              </p>
              <a
                href="/community"
                className="text-green-600 hover:text-green-700 font-semibold"
              >
                Join Forum →
              </a>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center border-l-4 border-yellow-500 transform hover:-translate-y-1 transition-all duration-300">
              <Mail className="h-8 w-8 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email Support</h3>
              <p className="text-gray-600 mb-4">
                Direct support for technical issues
              </p>
              <a
                href="mailto:pr@mohcc.gov.zw"
                className="text-yellow-600 hover:text-yellow-700 font-semibold"
              >
                Email Us →
              </a>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center border-l-4 border-red-500 transform hover:-translate-y-1 transition-all duration-300">
              <MessageSquare className="h-8 w-8 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Documentation</h3>
              <p className="text-gray-600 mb-4">
                Find answers in our detailed docs
              </p>
              <a
                href="/docs"
                className="text-red-600 hover:text-red-700 font-semibold"
              >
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
