import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import { FileText } from "lucide-react";
import dataDictionaryDoc from '../assets/documents/EstablishmentofaNationalDataDictionaryUsingOpenConceptLaOCL.docx';
import blueprintDoc from '../assets/documents/ImpiloTechnologyBlueprint.docx';
import stackDoc from '../assets/documents/ImpiloTechnologyStackandOnboardingSummary.docx';
import standardsDoc from '../assets/documents/MinimumTechnicalStandardsforInteroperabilitywiththeImpiloEcosystem.docx';

const Documentation = () => {
  const documents = [
    {
      title: "Impilo Technology Blueprint",
      path: blueprintDoc,
      description: "The technical architecture and system design of the Impilo Health Operating System.",
      color: "border-green-500",
      icon: <FileText className="w-6 h-6 text-green-600" />
    },
    {
      title: "Technology Stack & Onboarding Summary",
      path: stackDoc,
      description: "Overview of the technology stack and how teams and institutions onboard onto Impilo.",
      color: "border-yellow-500",
      icon: <FileText className="w-6 h-6 text-yellow-600" />
    },
    {
      title: "National Data Dictionary (OCL)",
      path: dataDictionaryDoc,
      description: "Establishing a national data dictionary using Open Concept Lab — terminology and definitions.",
      color: "border-red-500",
      icon: <FileText className="w-6 h-6 text-red-600" />
    },
    {
      title: "Minimum Technical Standards for Interoperability",
      path: standardsDoc,
      description: "The minimum technical standards for interoperating with the Impilo ecosystem.",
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
      description="Key documents and technical resources for the Impilo ecosystem"
    >
      <Helmet>
        <title>Resources — Impilo — National Health Operating System</title>
        <meta
          name="description"
          content="Download key Impilo resources for implementers, technical teams and partners — the Technology Blueprint, Technology Stack & Onboarding Summary, National Data Dictionary (OCL) and Minimum Technical Standards for Interoperability."
        />
        <meta
          name="keywords"
          content="Impilo resources, technology blueprint, data dictionary, OCL, interoperability standards, onboarding, Zimbabwe digital health"
        />
        <link rel="canonical" href="https://impilo.mohcc.gov.zw/resources" />
        <meta
          property="og:title"
          content="Impilo Resources & Documentation"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8 md:p-12 border-l-4 border-green-500"
          >
            <h2 className="text-2xl font-bold text-center mb-3">
              Documents &amp; technical resources
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-gray-600">
              For implementers, technical teams and partners working with the Impilo ecosystem.
              Click a card to download.
            </p>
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