import {
  Stethoscope,
  Database,
  Shield,
  LineChart,
  Share2,
  MessageSquare,
  Lock,
  BarChart3,
  Video,
  Users,
  GraduationCap,
  ScanLine,
  Activity,
  Package,
  Route,
  LogIn,
} from "lucide-react";
import PageLayout from "../components/PageLayout";
import cop from "../assets/images/engageB.jpg";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { links } from "../config/links";

const Solutions = () => {
  // Public overview of what the Impilo ecosystem supports. Every action to
  // start, deliver, manage or record a service happens inside vNext.
  const serviceAreas = [
    { icon: <Stethoscope className="h-6 w-6" />, title: "Electronic health records", description: "Longitudinal records that follow the person across the continuum of care." },
    { icon: <Video className="h-6 w-6" />, title: "Telemedicine", description: "Remote consultations connecting clients and providers across distance." },
    { icon: <Users className="h-6 w-6" />, title: "Citizen health access", description: "Personal health tools and services for members of the public." },
    { icon: <Activity className="h-6 w-6" />, title: "Provider & facility services", description: "Workspaces and facility modes for health workers and institutions." },
    { icon: <GraduationCap className="h-6 w-6" />, title: "Learning & capacity building", description: "Training and continuing professional development for the workforce." },
    { icon: <ScanLine className="h-6 w-6" />, title: "Diagnostics & imaging", description: "Orders, results and imaging workflows across the diagnostic pathway." },
    { icon: <Shield className="h-6 w-6" />, title: "Public health programmes", description: "Programme delivery, surveillance and population-health coordination." },
    { icon: <Package className="h-6 w-6" />, title: "Commodities & supply chain", description: "Stock, distribution and last-mile movement of health commodities." },
    { icon: <BarChart3 className="h-6 w-6" />, title: "Health system intelligence", description: "Insight and analytics to improve quality, efficiency and equity." },
    { icon: <Route className="h-6 w-6" />, title: "Referrals, orders & coordination", description: "Digital referrals and coordinated care across facilities and teams." },
  ];
  const ehrFeatures = [
    {
      icon: <Stethoscope className="h-8 w-8 text-green-600" />,
      title: "Patient Management",
      description: "Comprehensive patient registration and clinical workflow management including diagnostics and treatment plans",
      color: "border-l-4 border-green-500",
    },
    {
      icon: <Database className="h-8 w-8 text-yellow-600" />,
      title: "Inventory Management",
      description: "Complete inventory and supply chain management system for healthcare facilities",
      color: "border-l-4 border-yellow-500",
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-red-600" />,
      title: "Analytics & Reporting",
      description: "Advanced reporting and analytics tools for healthcare providers and decision makers",
      color: "border-l-4 border-red-500",
    },
    {
      icon: <Share2 className="h-8 w-8 text-green-600" />,
      title: "Integration Standards",
      description: "HL7 FHIR standards with SNOMED CT and ICD-11 coding support for clinical documentation",
      color: "border-l-4 border-green-500",
    },
  ];

  const engageFeatures = [
    {
      title: "Virtual Consultations",
      description: "Real-time telehealth consultations enabling remote healthcare delivery",
      color: "border-l-4 border-green-500 bg-green-50",
    },
    {
      title: "Remote Monitoring",
      description: "Advanced patient monitoring features for continuous care",
      color: "border-l-4 border-yellow-500 bg-yellow-50",
    },
    {
      title: "Secure Messaging",
      description: "Protected communication channels between patients and healthcare providers",
      color: "border-l-4 border-red-500 bg-red-50",
    },
    {
      title: "Mobile Integration",
      description: "Seamless mobile app integration for enhanced patient engagement",
      color: "border-l-4 border-green-500 bg-green-50",
    },
  ];

  const securityFeatures = [
    {
      icon: <Shield className="h-6 w-6 text-green-600" />,
      title: "Compliance Standards",
      description: "Full adherence to GDPR principles and Zimbabwe's Data Protection Act",
      color: "border-l-4 border-green-500",
    },
    {
      icon: <Lock className="h-6 w-6 text-yellow-600" />,
      title: "Data Protection",
      description: "Implementation of robust data encryption and access controls",
      color: "border-l-4 border-yellow-500",
    },
    {
      icon: <LineChart className="h-6 w-6 text-red-600" />,
      title: "Security Audits",
      description: "Regular security audits and comprehensive risk assessments",
      color: "border-l-4 border-red-500",
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-green-600" />,
      title: "Privacy Training",
      description: "Comprehensive training programs on data privacy for healthcare workers",
      color: "border-l-4 border-green-500",
    },
  ];

  return (
    <PageLayout
      title="Services"
      description="What Zimbabwe's National Health Operating System supports"
    >
      <Helmet>
        <title>Services — Impilo — National Health Operating System</title>
        <meta
          name="description"
          content="An overview of what Impilo supports: electronic health records, telemedicine, citizen access, provider and facility services, learning, diagnostics, public health programmes, commodities, health system intelligence and coordinated care. Service delivery happens in Impilo vNext."
        />
        <meta
          name="keywords"
          content="Impilo services, National Health Operating System, EHR, telemedicine, citizen services, diagnostics, public health, commodities, Zimbabwe, MoHCC"
        />
        <link rel="canonical" href="https://impilo.mohcc.gov.zw" />
        <meta
          property="og:title"
          content="Impilo Healthcare Solutions"
        />
        <meta
          property="og:description"
          content="Comprehensive healthcare management solutions for improved patient care."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://impilo.mohcc.gov.zw" />
      </Helmet>

      <div className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Ecosystem services overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-3 text-gray-800">What Impilo supports</h2>
            <p className="text-gray-600 max-w-3xl mb-8">
              Impilo is more than an electronic health record. It is a connected ecosystem. Explore
              the areas it supports below — and when you&apos;re ready to start, deliver or record a
              service, you&apos;ll be handed securely into Impilo vNext.
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
              {serviceAreas.map((s) => (
                <div key={s.title} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-700">
                    {s.icon}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-gray-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{s.description}</p>
                </div>
              ))}
            </div>
            <a
              href={links.vnextWork}
              className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-bold text-white shadow-sm transition-all hover:bg-green-700 hover:scale-105"
            >
              <LogIn className="h-5 w-5" /> Log in for work
            </a>
          </motion.div>

          {/* Electronic health records */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Electronic health records</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
              {ehrFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`bg-white rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 ${feature.color} transform hover:-translate-y-1`}
                >
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Impilo Engage Section with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Impilo Engage</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
              <div className="relative">
                <img
                  src={cop}
                  alt="Impilo Engage Solutions"
                  className="rounded-xl shadow-2xl w-full transform hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-500/10 to-yellow-500/10 hover:opacity-0 transition-opacity duration-300" />
              </div>
              <div className="grid gap-6">
                {engageFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-lg shadow-md p-6 ${feature.color} transform hover:-translate-y-1 transition-all duration-300`}
                  >
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Data Governance and Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Data Governance and Security</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md ${feature.color} transform hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-yellow-500 to-green-600 rounded-xl md:rounded-2xl p-8 md:p-12 text-white text-center border-2 md:border-4 border-white shadow-xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              Ready to deliver care?
            </h2>
            <p className="text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
              Service delivery, records, telemedicine and workflows happen securely inside Impilo
              vNext. Log in to get to work — or reach out if you&apos;re not sure where to start.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={links.vnextWork}
                className="inline-flex items-center gap-2 bg-white text-green-700 px-6 md:px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-colors duration-300 border-2 border-green-200"
              >
                <LogIn className="h-5 w-5" /> Log in for work
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border-2 border-white px-6 py-3 font-bold text-white hover:bg-white/10 transition-colors"
              >
                Contact us
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Solutions;