import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import SEO from "../components/SEO";
import {
  Database,
  Share2,
  Shield,
  BarChart3,
  Smartphone,
  RefreshCw,
} from "lucide-react";

const Features = () => {
  const mainFeatures = [
    {
      icon: <Database className="h-8 w-8 text-green-600" />,
      title: "Seamless Data Management",
      description:
        "Effortlessly capture, store, retrieve, and update patient information through an intuitive interface. Access medical histories, diagnoses, treatment plans, and medication records in one centralized location.",
      color: "border-green-500 bg-green-50",
    },
    {
      icon: <Share2 className="h-8 w-8 text-yellow-600" />,
      title: "Interoperability & Integration",
      description:
        "Connect seamlessly with existing health information systems across Zimbabwe's hospitals/clinics through our interoperability layer. Share vital patient data securely among authorized stakeholders.",
      color: "border-yellow-500 bg-yellow-50",
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: "Security & Compliance",
      description:
        "Ensure patient data security with industry-standard protocols, data encryption, access controls, and regular backups. Full compliance with local regulations and patient privacy protection.",
      color: "border-red-500 bg-red-50",
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
      title: "Analytics & Reporting",
      description:
        "Leverage powerful analytics and visualization tools for insights into population health trends, disease prevalence rates, and treatment outcomes. Generate comprehensive reports for informed decision-making.",
      color: "border-blue-500 bg-blue-50",
    },
  ];


  return (
    <PageLayout
      title="Our Features"
      description="Comprehensive healthcare modules designed for Zimbabwe's healthcare system"
    >
      <SEO
        title="Impilo Features - Comprehensive Healthcare Management System | MoHCC"
        description="Explore Impilo's comprehensive features including seamless data management, interoperability, security compliance, and powerful analytics for healthcare providers in Zimbabwe."
        keywords="healthcare features, EHR system, medical records, healthcare analytics, patient data security, Zimbabwe healthcare, healthcare management features, electronic health records"
        canonical="/features"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "Impilo Healthcare Management System",
          "description": "Comprehensive healthcare management system with advanced features for data management, interoperability, security, and analytics",
          "applicationCategory": "HealthcareApplication",
          "operatingSystem": "Web, Android, iOS",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "featureList": [
            "Seamless Data Management",
            "Interoperability & Integration",
            "Security & Compliance",
            "Analytics & Reporting"
          ]
        }}
      />

      <main className="min-h-screen">
        {/* Introduction */}
        <section className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Advanced Features for Modern Healthcare
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  The functionality Impilo offers helps healthcare providers
                  improve efficiency, reduce diagnostic errors, and advocate for
                  better public health policies in rural areas.
                </p>
              </motion.div>
            </div>

            {/* Main Features Grid */}
            <motion.div
              className="grid md:grid-cols-2 gap-6 md:gap-8 mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {mainFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 md:p-8 rounded-xl shadow-lg border-l-4 ${feature.color}`}
                >
                  <div className="flex items-center mb-4">
                    {feature.icon}
                    <h2 className="text-xl md:text-2xl font-bold ml-4">
                      {feature.title}
                    </h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* System Integration Note */}
            <motion.div
              className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 md:p-8 mb-16 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex justify-center gap-4 mb-4">
                <Smartphone className="h-8 w-8 text-green-600" />
                <RefreshCw className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-4">
                Easy-to-Use EHR & Hospital System
              </h2>
              <p className="text-gray-600 text-lg">
                Impilo combines and enhances existing open source products into
                a single comprehensive solution.
              </p>
            </motion.div>

            {/* Clinical Modules */}
            {/* <motion.div
              className="grid md:grid-cols-3 gap-6 md:gap-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {clinicalModules.map((category, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`bg-white rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all ${
                    colorStyles[category.color].border
                  }`}
                >
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                    {category.category}
                  </h3>
                  <ul className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <CheckCircle
                          className={`h-5 w-5 md:h-6 md:w-6 mt-0.5 mr-3 flex-shrink-0 ${
                            colorStyles[category.color].icon
                          }`}
                        />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`mt-6 md:mt-8 flex items-center font-semibold ${
                      colorStyles[category.color].button
                    }`}
                  >
                    Learn More <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </motion.div>
              ))}
            </motion.div> */}
          </div>
        </section>
      </main>
    </PageLayout>
  );
};

export default Features;
