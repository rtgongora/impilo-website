import {
  Stethoscope,
  Database,
  Shield,
  LineChart,
  Share2,
  MessageSquare,
  Lock,
  BarChart3,
} from "lucide-react";
import PageLayout from "../components/PageLayout";
import cop from "../assets/images/engageB.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const Solutions = () => {
  const ehrFeatures = [
    {
      icon: <Stethoscope className="h-8 w-8 text-green-600" />,
      title: "Patient Management",
      description: "Comprehensive patient registration and clinical workflow management including diagnostics and treatment plans",
      color: "border-l-4 border-green-500",
    },
    {
      icon: <Database className="h-8 w-8 text-yellow-600" />,
      title: "Inventory Management",
      description: "Complete inventory and supply chain management system for healthcare facilities",
      color: "border-l-4 border-yellow-500",
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-red-600" />,
      title: "Analytics & Reporting",
      description: "Advanced reporting and analytics tools for healthcare providers and decision makers",
      color: "border-l-4 border-red-500",
    },
    {
      icon: <Share2 className="h-8 w-8 text-green-600" />,
      title: "Integration Standards",
      description: "HL7 FHIR standards with SNOMED CT and ICD-11 coding support for clinical documentation",
      color: "border-l-4 border-green-500",
    },
  ];

  const engageFeatures = [
    {
      title: "Virtual Consultations",
      description: "Real-time telehealth consultations enabling remote healthcare delivery",
      color: "border-l-4 border-green-500 bg-green-50",
    },
    {
      title: "Remote Monitoring",
      description: "Advanced patient monitoring features for continuous care",
      color: "border-l-4 border-yellow-500 bg-yellow-50",
    },
    {
      title: "Secure Messaging",
      description: "Protected communication channels between patients and healthcare providers",
      color: "border-l-4 border-red-500 bg-red-50",
    },
    {
      title: "Mobile Integration",
      description: "Seamless mobile app integration for enhanced patient engagement",
      color: "border-l-4 border-green-500 bg-green-50",
    },
  ];

  const securityFeatures = [
    {
      icon: <Shield className="h-6 w-6 text-green-600" />,
      title: "Compliance Standards",
      description: "Full adherence to GDPR principles and Zimbabwe's Data Protection Act",
      color: "border-l-4 border-green-500",
    },
    {
      icon: <Lock className="h-6 w-6 text-yellow-600" />,
      title: "Data Protection",
      description: "Implementation of robust data encryption and access controls",
      color: "border-l-4 border-yellow-500",
    },
    {
      icon: <LineChart className="h-6 w-6 text-red-600" />,
      title: "Security Audits",
      description: "Regular security audits and comprehensive risk assessments",
      color: "border-l-4 border-red-500",
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-green-600" />,
      title: "Privacy Training",
      description: "Comprehensive training programs on data privacy for healthcare workers",
      color: "border-l-4 border-green-500",
    },
  ];

  return (
    <PageLayout
      title="Solutions"
      description="Comprehensive healthcare management solutions"
    >
      <SEO
        title="Impilo Solutions - Healthcare Management System | MoHCC"
        description="Discover Impilo's comprehensive healthcare solutions including EHR, telehealth, secure data management, and analytics. Transform healthcare delivery in Zimbabwe."
        keywords="healthcare solutions, EHR, telehealth, data security, Zimbabwe healthcare, Impilo solutions, healthcare management, patient management, healthcare analytics"
        canonical="/solutions"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "Impilo Healthcare Solutions",
          "description": "Comprehensive healthcare management solutions including EHR, telehealth, and secure data management",
          "category": "Healthcare Software",
          "brand": {
            "@type": "Brand",
            "name": "Impilo"
          },
          "manufacturer": {
            "@type": "Organization",
            "name": "Ministry of Health and Child Care, Zimbabwe"
          }
        }}
      />

      <div className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Impilo EHR Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Impilo EHR</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
              {ehrFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`bg-white rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 ${feature.color} transform hover:-translate-y-1`}
                >
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Impilo Engage Section with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Impilo Engage</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
              <div className="relative">
                <img
                  src={cop}
                  alt="Impilo Engage Solutions"
                  className="rounded-xl shadow-2xl w-full transform hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-500/10 to-yellow-500/10 hover:opacity-0 transition-opacity duration-300" />
              </div>
              <div className="grid gap-6">
                {engageFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-lg shadow-md p-6 ${feature.color} transform hover:-translate-y-1 transition-all duration-300`}
                  >
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Data Governance and Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Data Governance and Security</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md ${feature.color} transform hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-yellow-500 to-green-600 rounded-xl md:rounded-2xl p-8 md:p-12 text-white text-center border-2 md:border-4 border-white shadow-xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              Transform Your Healthcare Delivery
            </h2>
            <p className="text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
              Experience the future of healthcare with Impilo's comprehensive solutions.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-white text-green-600 px-6 md:px-8 py-3 rounded-full hover:bg-green-50 transition-colors duration-300 border-2 border-green-200"
              >
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Solutions;