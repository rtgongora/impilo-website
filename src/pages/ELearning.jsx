import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import SEO from "../components/SEO";
import {
  BookOpen,
  Shield,
  Share2,
  FileBox,
  Video,
  GraduationCap,
} from "lucide-react";

const ELearning = () => {
  const trainingModules = [
    {
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: "Impilo EHR Operations",
      description:
        "Comprehensive step-by-step tutorials covering all system functionalities. Learn essential operations for daily healthcare management and patient care delivery.",
      color: "border-green-500 bg-green-50",
    },
    {
      icon: <Shield className="h-8 w-8 text-yellow-600" />,
      title: "Data Privacy and Security",
      description:
        "In-depth courses on data protection best practices and legal compliance requirements. Understand your obligations in maintaining patient data confidentiality.",
      color: "border-yellow-500 bg-yellow-50",
    },
    {
      icon: <Share2 className="h-8 w-8 text-red-600" />,
      title: "Interoperability Standards",
      description:
        "Specialized training modules on healthcare data standards including HL7, SNOMED CT, and ICD-11 integration. Master the technical aspects of health data exchange.",
      color: "border-red-500 bg-red-50",
    },
    {
      icon: <FileBox className="h-8 w-8 text-blue-600" />,
      title: "Resource Downloads",
      description:
        "Access comprehensive user manuals, guidelines, and role-specific documentation. All materials are regularly updated to reflect the latest system features.",
      color: "border-blue-500 bg-blue-50",
    },
  ];

  return (
    <PageLayout
      title="E-Learning"
      description="Comprehensive training resources for Impilo EHR"
    >
      <SEO
        title="Impilo E-Learning - Healthcare Training Platform | MoHCC"
        description="Access comprehensive e-learning resources for Impilo EHR including system operations, data privacy, interoperability standards, and interactive training materials. Master the Impilo system with our training modules."
        keywords="healthcare training, EHR system training, medical data standards, healthcare e-learning, Impilo training, healthcare education, medical software training"
        canonical="/learning"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Course",
          "name": "Impilo EHR Training",
          "description": "Comprehensive e-learning resources for Impilo EHR system operations, data privacy, and interoperability standards",
          "provider": {
            "@type": "Organization",
            "name": "Ministry of Health and Child Care, Zimbabwe"
          },
          "educationalLevel": "Professional",
          "courseCode": "IMPILO-101"
        }}
      />

      <main className="min-h-screen">
        <section className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Training Modules
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Access comprehensive training materials designed to help you master the Impilo EHR system
                  and deliver better healthcare services.
                </p>
              </motion.div>
            </div>

            {/* Training Modules Grid */}
            <motion.div
              className="grid md:grid-cols-2 gap-6 md:gap-8 mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {trainingModules.map((module, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 md:p-8 rounded-xl shadow-lg border-l-4 ${module.color}`}
                >
                  <div className="flex items-center mb-4">
                    {module.icon}
                    <h2 className="text-xl md:text-2xl font-bold ml-4">
                      {module.title}
                    </h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {module.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Interactive Content Section */}
            <motion.div
              className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 md:p-8 mb-16 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex justify-center gap-4 mb-4">
                <Video className="h-8 w-8 text-green-600" />
                <GraduationCap className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-4">
                Interactive Learning Content
              </h2>
              <p className="text-gray-600 text-lg">
                Engage with our interactive learning materials including videos, quizzes, and 
                practical scenarios designed to enhance your understanding of the Impilo EHR system.
              </p>
            </motion.div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
};

export default ELearning;