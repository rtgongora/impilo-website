import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import {
  BookOpen,
  Shield,
  Share2,
  FileBox,
  Video,
  GraduationCap,
  LogIn,
} from "lucide-react";
import { links } from "../config/links";

const ELearning = () => {
  const trainingModules = [
    {
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: "Getting started with Impilo",
      description:
        "Plain-language orientation to the Impilo ecosystem — what it is, who it's for, and how to find your way around before you begin.",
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
      title="Training & Support"
      description="Orientation, guides and support for the Impilo ecosystem"
    >
      <Helmet>
        <title>Training & Support — Impilo</title>
        <meta
          name="description"
          content="Public orientation, guides, manuals, FAQs and support for Impilo. Course enrolment, learning progress, quizzes and certificates happen securely inside Impilo vNext (Fundo)."
        />
        <meta
          name="keywords"
          content="Impilo training, support, orientation, guides, manuals, onboarding, Fundo, Zimbabwe digital health"
        />
        <link rel="canonical" href="https://impilo.mohcc.gov.zw/training" />
      </Helmet>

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
                  Training &amp; Support
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Orientation, guides and support to help you find your way around Impilo. Actual
                  courses, learning progress, quizzes and certificates happen inside Impilo vNext
                  (Fundo) once you log in.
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
                Courses, quizzes &amp; certificates live in Impilo vNext
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Interactive courses, videos, quizzes, practical scenarios, your learning progress and
                certificates are delivered securely inside Impilo vNext (Fundo). This page is for
                public orientation and support; log in to start learning and keep your record.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={links.vnextWork}
                  className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-bold text-white shadow-sm transition-all hover:bg-green-700 hover:scale-105"
                >
                  <LogIn className="h-5 w-5" /> Log in to start learning
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full border-2 border-green-600 px-6 py-3 font-bold text-green-700 hover:bg-green-50 transition-colors"
                >
                  Get support
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
};

export default ELearning;