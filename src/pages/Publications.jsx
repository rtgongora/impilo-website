import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import SEO from "../components/SEO";
import { FileText, Download, ExternalLink, BookOpen, FileCheck } from "lucide-react";
import onedoc from '../assets/documents/EstablishmentofaNationalDataDictionaryUsingOpenConceptLaOCL.docx';
import twodoc from '../assets/documents/ImpiloTechnologyBlueprint.docx';
import threedoc from '../assets/documents/ImpiloTechnologyStackandOnboardingSummary.docx';
import fourDoc from '../assets/documents/MinimumTechnicalStandardsforInteroperabilitywiththeImpiloEcosystem.docx';

const Publications = () => {
  const publications = [
    {
      id: 1,
      title: "Establishment of a National Data Dictionary Using Open Concept Lab (OCL)",
      description: "Comprehensive guide on establishing a national data dictionary using Open Concept Lab for standardized healthcare terminology.",
      category: "Technical Documentation",
      type: "Document",
      date: "2024-12-15",
      file: onedoc,
      download: true,
    },
    {
      id: 2,
      title: "Impilo Technology Blueprint",
      description: "Detailed technology blueprint outlining the architecture, infrastructure, and technical specifications of the Impilo EHR system.",
      category: "Technical Documentation",
      type: "Document",
      date: "2024-11-20",
      file: twodoc,
      download: true,
    },
    {
      id: 3,
      title: "Impilo Technology Stack and Onboarding Summary",
      description: "Complete overview of the technology stack used in Impilo and a comprehensive onboarding guide for new developers and implementers.",
      category: "Technical Documentation",
      type: "Document",
      date: "2024-10-10",
      file: threedoc,
      download: true,
    },
    {
      id: 4,
      title: "Minimum Technical Standards for Interoperability with the Impilo Ecosystem",
      description: "Standards and guidelines for ensuring interoperability between Impilo and other healthcare information systems.",
      category: "Standards",
      type: "Document",
      date: "2024-09-05",
      file: fourDoc,
      download: true,
    },
  ];

  const categories = ["All", "Technical Documentation", "Standards", "Research", "Reports"];

  return (
    <PageLayout
      title="Publications"
      description="Access technical documentation, standards, and research publications"
    >
      <SEO
        title="Publications - Impilo EHR Documentation | MoHCC"
        description="Access comprehensive technical documentation, standards, research publications, and guides for the Impilo EHR system."
        keywords="Impilo documentation, healthcare technology publications, EHR standards, technical documentation, healthcare research"
        canonical="/publications"
      />

      <main className="min-h-screen py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 rounded-full p-4">
                <BookOpen className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Publications
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Access technical documentation, standards, research publications,
              and comprehensive guides for the Impilo EHR system.
            </p>
          </motion.div>

          {/* Publications Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-6 md:gap-8"
          >
            {publications.map((pub) => (
              <motion.article
                key={pub.id}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-green-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="bg-green-100 rounded-lg p-3 mr-4">
                      <FileText className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                        {pub.category}
                      </span>
                    </div>
                  </div>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {pub.title}
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {pub.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-500">
                    {new Date(pub.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                  {pub.download && pub.file && (
                    <a
                      href={pub.file}
                      download
                      className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-sm"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Additional Resources Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 md:mt-20 bg-white rounded-xl shadow-lg p-8 md:p-12 border-l-4 border-green-500"
          >
            <div className="flex items-center mb-6">
              <FileCheck className="h-8 w-8 text-green-600 mr-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Additional Resources
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Technical Standards
                </h3>
                <p className="text-gray-600 mb-4">
                  Access comprehensive technical standards and interoperability guidelines.
                </p>
                <a
                  href="/technical"
                  className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold"
                >
                  View Standards
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Documentation
                </h3>
                <p className="text-gray-600 mb-4">
                  Explore user guides, API documentation, and implementation resources.
                </p>
                <a
                  href="/docs"
                  className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold"
                >
                  View Documentation
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </PageLayout>
  );
};

export default Publications;

