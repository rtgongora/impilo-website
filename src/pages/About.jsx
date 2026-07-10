/* eslint-disable react/no-unescaped-entities */
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import { Activity, Target, Cloud, Shield } from "lucide-react";

const About = () => {
  const objectives = [
    {
      icon: <Activity className="h-6 w-6 md:h-8 md:w-8 text-green-600" />,
      title: "Patient Care",
      description:
        "Improve patient care and management through the continuum of care",
      color: "border-l-4 border-green-500 bg-green-50",
    },
    {
      icon: <Target className="h-6 w-6 md:h-8 md:w-8 text-yellow-600" />,
      title: "Health Delivery System",
      description:
        "Increase efficiencies, improve quality of care, and reduce costs",
      color: "border-l-4 border-yellow-500 bg-yellow-50",
    },
    {
      icon: <Cloud className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
      title: "Information Management",
      description:
        "Enable collaboration between all stakeholders in healthcare delivery",
      color: "border-l-4 border-red-500 bg-red-50",
    },
    {
      icon: <Shield className="h-6 w-6 md:h-8 md:w-8 text-green-600" />,
      title: "Technology Integration",
      description: "Seamlessly integrate with existing healthcare ICT systems",
      color: "border-l-4 border-green-500 bg-green-50",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <PageLayout
      title="About Impilo"
      description="Empowering Healthcare in Zimbabwe"
    >
      <Helmet>
        <title>
          About Impilo — Zimbabwe's National Health Operating System
        </title>
        <meta
          name="description"
          content="Learn about Impilo — how it evolved from an electronic health record into Zimbabwe's National Health Operating System, led by the Ministry of Health and Child Care since 2015, supporting service delivery, interoperability, telemedicine, learning and public health."
        />
        <meta
          name="keywords"
          content="Impilo, National Health Operating System, Zimbabwe, MoHCC, electronic health records, telemedicine, interoperability, learning, public health"
        />
        <meta
          property="og:title"
          content="About Impilo — Zimbabwe's National Health Operating System"
        />
        <meta
          property="og:description"
          content="Learn about Impilo, Zimbabwe's innovative electronic health record system transforming healthcare delivery since 2015."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://impilo.mohcc.gov.zw/about" />
      </Helmet>

      <main className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* History & Context Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-16 md:mb-24"
          >
            <div className="bg-gradient-to-r from-green-50 via-yellow-50 to-red-50 p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                About Impilo
              </h1>
              <div className="prose prose-lg text-gray-600 max-w-none">
                <p className="mb-6">
                  Since February 2015, the Government of Zimbabwe (GoZ) Ministry
                  of Health and Child Care (MoHCC) has been designing,
                  developing, and testing Impilo to improve the standard quality
                  of care in public health facilities, reduce the burden of
                  paper data collection for healthcare workers, manage
                  patient-level data, and generate key indicator reports for
                  priority health programmes.
                </p>
                <div className="grid md:grid-cols-2 gap-6 my-8">
                  <div className="bg-white/50 rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                      Current Implementation
                    </h3>
                    <p className="text-gray-600">
                      1,023 health facilities implementing Impilo EHR:
                      <br />• 75% on full web version
                      <br />• 25% on mobile app
                      <br />
                      (as of July 2023)
                    </p>
                  </div>
                  <div className="bg-white/50 rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                      Future Goals
                    </h3>
                    <p className="text-gray-600">
                      Planning deployment to all 1,800 health facilities in
                      Zimbabwe, with complete migration to the full web version.
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">
                  With widening support from development partners and donors,
                  Impilo is being scaled up as the unified national information
                  system for patient data and services, per plans outlined in the
                  National EHR Roadmap and aligned with the Government of Zimbabwe
                  National Development Strategy 1 (2021-2025).
                </p>
                <p className="text-gray-600">
                  What began as an electronic health record has grown into a
                  national <strong>Health Operating System</strong> — connecting
                  care, telemedicine, registries, learning, diagnostics, public
                  health programmes, citizen services and health system
                  intelligence, so that information and services move safely with
                  the people they serve.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Public website vs vNext */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-16 md:mb-24"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-2">This website</h3>
                <p className="text-gray-600">
                  A public gateway for everyone — visibility, orientation,
                  documentation, training materials, programme updates, support
                  and how to get involved. One address:{" "}
                  <span className="font-semibold">impilo.mohcc.gov.zw</span>.
                </p>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Impilo vNext</h3>
                <p className="text-gray-600">
                  The secure, authenticated platform where care actually happens —
                  login, EHR, telemedicine, citizen services, provider and facility
                  work, learning journeys, orders, referrals and audit trails.
                  You&apos;re handed there whenever you start real work.
                </p>
              </div>
            </div>
          </motion.section>

          {/* MoHCC Goal Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-16 md:mb-24"
          >
            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                MoHCC Goal for Impilo EHR
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                The overall goal of national Impilo EHR development and
                deployment is to build a standards-based, interoperable,
                patient-centric system that assists in patient care and
                management through the continuum of care so as to ensure the
                highest quality of health service delivery in Zimbabwe.
              </p>
            </div>
          </motion.section>

          {/* Objectives Grid */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="mb-16 md:mb-24"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              Specific Objectives
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {objectives.map((objective, index) => (
                <motion.article
                  key={index}
                  variants={itemVariants}
                  className={`bg-white rounded-xl shadow-lg p-6 md:p-8 ${objective.color} 
                    transform hover:-translate-y-1 transition-all duration-300`}
                >
                  <div
                    className={`h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center mb-4 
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
                    {objective.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-2">
                    {objective.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">
                    {objective.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.section>

          {/* Implementation Phases */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Short Term Outputs */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-yellow-500"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Short Term Outputs
              </h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">•</span>
                  Decommission paper-based registers
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">•</span>
                  Integrate all diseases/conditions into one solution
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">•</span>
                  Standardize ICT equipment requirements
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">•</span>
                  Enhance patient care and management
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-500 mr-2">•</span>
                  Improve patient tracking and reporting
                </li>
              </ul>
            </motion.section>

            {/* Long Term Outcome */}
            <motion.section
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Long Term Outcome
              </h2>
              <p className="text-gray-600 leading-relaxed">
                The long-term outcome will be a standards-based, interoperable,
                patient-centric electronic health record system in all health
                facilities in Zimbabwe, aligned with the Government of Zimbabwe
                National Development Strategy 1 (2021-2025). This system will
                serve as the unified platform for healthcare delivery across the
                nation.
              </p>
            </motion.section>
          </div>
        </div>
      </main>
    </PageLayout>
  );
};

export default About;
