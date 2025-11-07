import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import SEO from "../components/SEO";
import { Server, Layout, FileText } from "lucide-react";
import ent from "../assets/images/architecture/ent.webp";
import onedoc from '../assets/documents/EstablishmentofaNationalDataDictionaryUsingOpenConceptLaOCL.docx';
import twodoc from '../assets/documents/ImpiloTechnologyBlueprint.docx';
import threedoc from '../assets/documents/ImpiloTechnologyStackandOnboardingSummary.docx';
import fourDoc from '../assets/documents/ImpiloTechnologyBlueprint.docx';

const Technical = () => {
  const techStackData = {
    serverSide: [
      { name: "Java", description: "Core development language for backend" },
      {
        name: "Event Sourcing",
        description: "Software development pattern for capturing application state",
      },
      {
        name: "Node",
        description: "Runtime environment for Angular frontend compilation",
      },
      {
        name: "Python",
        description: "Used for analytics and deduplication process",
      },
      {
        name: "Postgres",
        description: "Database for National Data Repository",
      },
      {
        name: "Spring Boot",
        description: "Framework for building Java applications",
      },
      {
        name: "Maven",
        description: "Build automation and dependency management",
      },
      { name: "Docker", description: "Container platform for deployment" },
      { name: "Linux", description: "Operating system environment" },
      { name: "CQRS", description: "Architectural pattern for data handling" },
      { name: "Gradle", description: "Build tool for Android mobile apps" },
      { name: "GitHub", description: "Code repository and version control" },
      { name: "MySQL", description: "Relational database management system" },
    ],
    clientSide: [
      { name: "Angular", description: "Frontend framework" },
      { name: "JavaScript", description: "Frontend programming language" },
      { name: "PowerBI", description: "Business analytics and reporting" },
      { name: "Android", description: "Mobile app development platform" },
      { name: "Bootstrap", description: "Frontend responsive framework" },
      { name: "Jira", description: "Project management and issue tracking" },
      { name: "PHP", description: "Server-side scripting for websites" },
      { name: "Apache", description: "Web server software" },
      { name: "Jasper Reports", description: "Reporting library for Java" },
    ],
  };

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
      title="Technical Standards"
      description="Technical specifications and implementation details for Impilo EHR"
    >
      <SEO
        title="Impilo Technical - Implementation Details and Specifications | MoHCC"
        description="Technical specifications, architecture, and implementation details for the Impilo EHR system. Learn about technology stack, system architecture, and technical documentation."
        keywords="Impilo technical, healthcare system architecture, EHR implementation, technical specifications, healthcare technology stack, system architecture, healthcare IT"
        canonical="/technical"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          "headline": "Impilo EHR Technical Documentation",
          "description": "Technical specifications and implementation details for the Impilo EHR system",
          "author": {
            "@type": "Organization",
            "name": "Ministry of Health and Child Care, Zimbabwe"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Ministry of Health and Child Care, Zimbabwe"
          }
        }}
      />

      <main className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Technology Stack */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              Technology Stack
            </h2>

            {/* Server Side Technologies */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Server className="h-6 w-6 text-green-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">
                  Server-Side Technologies
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {techStackData.serverSide.map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {tech.name}
                    </h4>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Client Side Technologies */}
            <div>
              <div className="flex items-center mb-6">
                <Layout className="h-6 w-6 text-yellow-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">
                  Client-Side Technologies
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {techStackData.clientSide.map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {tech.name}
                    </h4>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* System Architecture Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-blue-500">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                System Architecture
              </h2>
              <p className="text-gray-600 mb-8">
                This is a high-level architectural design diagram of the Impilo
                Electronic Health Record System. It shows how the various
                components are linked together in the application ecosystem and
                provides a high-level view of data flow from facilities to the
                central server and DHIS2 reporting platform.
              </p>
              <div className="relative">
                <img
                  src={ent}
                  alt="Impilo System Architecture Diagram"
                  className="rounded-lg shadow-xl w-full"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-lg" />
              </div>
              <div className="mt-6 text-sm text-gray-500 text-center">
                Enterprise Architecture Diagram - Impilo EHR System
              </div>
            </div>
          </motion.section>

          {/* Documents Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8 md:p-12 border-l-4 border-green-500"
          >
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

export default Technical;