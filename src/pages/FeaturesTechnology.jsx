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
  Server,
  Code,
  Cloud,
  Lock,
  Zap,
} from "lucide-react";

const FeaturesTechnology = () => {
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

  const technologyStack = {
    serverSide: [
      { name: "Java", description: "Core development language for backend", icon: <Code className="h-5 w-5" /> },
      { name: "Spring Boot", description: "Framework for building Java applications", icon: <Server className="h-5 w-5" /> },
      { name: "PostgreSQL", description: "Database for National Data Repository", icon: <Database className="h-5 w-5" /> },
      { name: "MySQL", description: "Relational database management system", icon: <Database className="h-5 w-5" /> },
      { name: "Docker", description: "Container platform for deployment", icon: <Cloud className="h-5 w-5" /> },
      { name: "Event Sourcing", description: "Pattern for capturing application state", icon: <RefreshCw className="h-5 w-5" /> },
      { name: "CQRS", description: "Architectural pattern for data handling", icon: <Zap className="h-5 w-5" /> },
    ],
    clientSide: [
      { name: "Angular", description: "Frontend framework", icon: <Code className="h-5 w-5" /> },
      { name: "React", description: "UI library for web applications", icon: <Code className="h-5 w-5" /> },
      { name: "Flutter", description: "Cross-platform mobile framework", icon: <Smartphone className="h-5 w-5" /> },
      { name: "JavaScript", description: "Programming language for web", icon: <Code className="h-5 w-5" /> },
    ],
    infrastructure: [
      { name: "Linux", description: "Operating system environment", icon: <Server className="h-5 w-5" /> },
      { name: "Docker", description: "Containerization platform", icon: <Cloud className="h-5 w-5" /> },
      { name: "HL7 FHIR", description: "Healthcare interoperability standard", icon: <Share2 className="h-5 w-5" /> },
      { name: "DHIS2 Integration", description: "Health information system integration", icon: <Database className="h-5 w-5" /> },
    ],
  };

  return (
    <PageLayout
      title="Features & Technology"
      description="Comprehensive features and technology stack powering Impilo EHR"
    >
      <SEO
        title="Features & Technology - Impilo EHR | MoHCC"
        description="Explore Impilo's comprehensive features and modern technology stack including seamless data management, interoperability, security, and powerful analytics."
        keywords="Impilo features, EHR technology, healthcare technology stack, electronic health records features, healthcare software architecture"
        canonical="/features-technology"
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
                  Features & Technology
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Discover the powerful features and modern technology stack that
                  powers Impilo EHR, designed to improve healthcare delivery across Zimbabwe.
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
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Technology Stack
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Built with modern, scalable technologies to ensure reliability,
                performance, and interoperability.
              </p>
            </motion.div>

            {/* Server-Side Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Server className="h-6 w-6 mr-3 text-green-600" />
                Server-Side Technologies
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {technologyStack.serverSide.map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-green-500 transition-colors"
                  >
                    <div className="flex items-center mb-2">
                      <div className="text-green-600 mr-2">{tech.icon}</div>
                      <h4 className="font-semibold text-gray-900">{tech.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Client-Side Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-12"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Smartphone className="h-6 w-6 mr-3 text-green-600" />
                Client-Side Technologies
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {technologyStack.clientSide.map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-green-500 transition-colors"
                  >
                    <div className="flex items-center mb-2">
                      <div className="text-green-600 mr-2">{tech.icon}</div>
                      <h4 className="font-semibold text-gray-900">{tech.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Infrastructure */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Cloud className="h-6 w-6 mr-3 text-green-600" />
                Infrastructure & Standards
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {technologyStack.infrastructure.map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-green-500 transition-colors"
                  >
                    <div className="flex items-center mb-2">
                      <div className="text-green-600 mr-2">{tech.icon}</div>
                      <h4 className="font-semibold text-gray-900">{tech.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Security & Compliance Section */}
        <section className="py-12 md:py-20 bg-gradient-to-br from-green-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8 md:p-12 border-l-4 border-green-500"
            >
              <div className="flex items-center mb-6">
                <Lock className="h-8 w-8 text-green-600 mr-4" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Security & Compliance
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Data Security
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Industry-standard encryption protocols
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Role-based access controls
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Regular security audits and updates
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Compliance
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Local healthcare regulations
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Patient privacy protection
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      HL7 FHIR standards compliance
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
};

export default FeaturesTechnology;

