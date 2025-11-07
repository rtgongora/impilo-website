import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import SEO from "../components/SEO";
import { FileText } from "lucide-react";
import onedoc from '../assets/documents/EstablishmentofaNationalDataDictionaryUsingOpenConceptLaOCL.docx';
import twodoc from '../assets/documents/ImpiloTechnologyBlueprint.docx';
import threedoc from '../assets/documents/ImpiloTechnologyStackandOnboardingSummary.docx';
import fourDoc from '../assets/documents/ImpiloTechnologyBlueprint.docx';

const Documentation = () => {
  const documents = [
    {
      title: "Technology Blueprint",
      path: fourDoc,
      description: "Comprehensive technical architecture and system design",
      color: "border-green-500",
      icon: <FileText className="w-6 h-6 text-green-600" />
    },
    {
      title: "Technology Stack & Onboarding",
      path: threedoc,
      description: "Technical stack overview and onboarding procedures",
      color: "border-yellow-500",
      icon: <FileText className="w-6 h-6 text-yellow-600" />
    },
    {
      title: "National Data Dictionary",
      path: onedoc,
      description: "Standards for health data terminology and definitions",
      color: "border-red-500",
      icon: <FileText className="w-6 h-6 text-red-600" />
    },
    {
      title: "Technical Standards",
      path: twodoc,
      description: "Minimum requirements for system implementation",
      color: "border-blue-500",
      icon: <FileText className="w-6 h-6 text-blue-600" />
    }
  ];

  const handleDownload = (path) => {
    const link = document.createElement("a");
    link.href = path;
    link.download = path.split("/").pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <PageLayout
      title="Resources"
      description="Access key resources and documentation for Impilo EHR"
    >
      <SEO
        title="Impilo Documentation - Technical Resources | MoHCC"
        description="Access essential documentation and technical resources for the Impilo EHR system. Download technology blueprints, technical standards, and implementation guides."
        keywords="Impilo documentation, healthcare system docs, EHR implementation, technical documentation, healthcare resources, system documentation"
        canonical="/docs"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Impilo Documentation",
          "description": "Technical documentation and resources for the Impilo EHR system",
          "url": "https://impilo.mohcc.gov.zw/docs"
        }}
      />

      <main className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8 md:p-12 border-l-4 border-green-500"
          >
            <h2 className="text-2xl font-bold text-center mb-8">
               Resources
            </h2>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {documents.map((doc, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handleDownload(doc.path, `${doc.title}.docx`)}
                  className={`cursor-pointer block p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 border-l-4 ${doc.color}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      {doc.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{doc.title}</h3>
                      <p className="text-gray-600 mb-4">{doc.description}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                        <span>Download Document</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>
      </main>
    </PageLayout>
  );
};

export default Documentation;