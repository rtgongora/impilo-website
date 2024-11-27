import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
// import { FileText, Book, Code, Settings, Server, Layout } from "lucide-react";
import { Server, Layout } from "lucide-react";
import ent from "../assets/images/architecture/ent.webp";

const Documentation = () => {
  const techStack = {
    serverSide: [
      { name: "Java", description: "Core development language for backend" },
      {
        name: "Event Sourcing",
        description:
          "Software development pattern for capturing application state",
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

  // const docSections = [
  //   {
  //     icon: <FileText className="h-6 w-6 text-green-600" />,
  //     title: "Getting Started",
  //     links: [
  //       "Quick Start Guide",
  //       "Installation",
  //       "Basic Configuration",
  //       "First Steps",
  //     ],
  //     color: "border-l-4 border-green-500 bg-green-50",
  //   },
  //   {
  //     icon: <Book className="h-6 w-6 text-yellow-600" />,
  //     title: "User Guides",
  //     links: [
  //       "Patient Management",
  //       "Clinical Services",
  //       "Pharmacy Module",
  //       "Reports & Analytics",
  //     ],
  //     color: "border-l-4 border-yellow-500 bg-yellow-50",
  //   },
  //   {
  //     icon: <Code className="h-6 w-6 text-red-600" />,
  //     title: "API Reference",
  //     links: [
  //       "Authentication",
  //       "Endpoints",
  //       "Data Models",
  //       "Integration Guide",
  //     ],
  //     color: "border-l-4 border-red-500 bg-red-50",
  //   },
  //   {
  //     icon: <Settings className="h-6 w-6 text-green-600" />,
  //     title: "Configuration",
  //     links: [
  //       "System Settings",
  //       "User Management",
  //       "Security",
  //       "Customization",
  //     ],
  //     color: "border-l-4 border-green-500 bg-green-50",
  //   },
  // ];

  return (
    <PageLayout
      title="Documentation"
      description="Everything you need to implement and use Impilo EHR"
    >
      <Helmet>
        <title>Impilo Documentation - Technical Guides and API Reference</title>
        <meta
          name="description"
          content="Comprehensive documentation for Impilo EHR system including technical guides, API reference, and implementation details."
        />
        <meta
          name="keywords"
          content="Impilo documentation, healthcare system docs, EHR implementation, technical guides, API reference"
        />
        <link rel="canonical" href="https://impilo.mohcc.gov.zw/documentation" />
        <meta
          property="og:title"
          content="Impilo EHR Documentation and Technical Guides"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mb-16"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search documentation..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600"
              />
            </div>
          </motion.div> */}

          {/* Documentation Sections */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16"
          >
            {docSections.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className={`bg-white rounded-xl shadow-lg p-6 md:p-8 ${section.color} transform hover:-translate-y-1 transition-all duration-300`}
              >
                <div
                  className={`h-12 w-12 rounded-full flex items-center justify-center mb-6 
                  ${
                    index % 4 === 0
                      ? "bg-green-100"
                      : index % 4 === 1
                      ? "bg-yellow-100"
                      : index % 4 === 2
                      ? "bg-red-100"
                      : "bg-green-100"
                  }`}
                >
                  {section.icon}
                </div>
                <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="text-gray-600 hover:text-green-600 hover:underline"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div> */}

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
                {techStack.serverSide.map((tech, index) => (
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
                {techStack.clientSide.map((tech, index) => (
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

          {/* Additional Resources */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8 md:p-12 border-l-4 border-green-500"
          >
            <h2 className="text-2xl font-bold text-center mb-8">
              Additional Resources
            </h2>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <motion.a
                whileHover={{ scale: 1.02 }}
                href="#"
                className="block p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 border-l-4 border-green-500"
              >
                <h3 className="text-lg font-semibold mb-2">Video Tutorials</h3>
                <p className="text-gray-600">
                  Learn through step-by-step video guides
                </p>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                href="#"
                className="block p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 border-l-4 border-yellow-500"
              >
                <h3 className="text-lg font-semibold mb-2">Code Examples</h3>
                <p className="text-gray-600">
                  Practical implementation examples
                </p>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                href="#"
                className="block p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 border-l-4 border-red-500"
              >
                <h3 className="text-lg font-semibold mb-2">Community Forums</h3>
                <p className="text-gray-600">Get help from the community</p>
              </motion.a>
            </div>
          </motion.section>
        </div>
      </main>
    </PageLayout>
  );
};

export default Documentation;
