import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import SEO from "../components/SEO";
import {
  CheckCircle,
  Heart,
  Activity,
  Users,
  Bell,
  Calendar,
  Stethoscope,
  Baby,
  Thermometer,
  Clipboard,
  PillIcon,
  X,
} from "lucide-react";
import AnimatedHero from "./AnimatedHero";
import javascript from "../assets/images/JavaScript.png";
import flutter from "../assets/images/Flutter.png";
import hl7 from "../assets/images/HL7.png";
import dart from "../assets/images/Dart.png";
import mysql from "../assets/images/MySQL.png";
import typescript from "../assets/images/techstack/ts.webp";
import dhis2 from "../assets/images/DHIS2.png";
import java from "../assets/images/techstack/java-logo-1.webp";
import kafka from "../assets/images/techstack/kafka.webp";
import gih from "../assets/images/hea.gif";

// Partner Image Imports
import bmgf from "../assets/images/partners/bmgf-1.webp";
import pepfar from "../assets/images/partners/pepfar.webp";
import chai from "../assets/images/partners/chai.webp";
import cordaid from "../assets/images/partners/cordaid.webp";
import egpaf from "../assets/images/partners/egpaf.webp";
import global from "../assets/images/partners/global.webp";
import jf from "../assets/images/partners/jf.webp";
import cdc from "../assets/images/partners/CDC-logo.webp";
import psh from "../assets/images/partners/psh.webp";
import undp from "../assets/images/partners/undp2.webp";
import unicef from "../assets/images/partners/unicef.webp";
import who from "../assets/images/partners/who.webp";
import worldBank from "../assets/images/partners/world-bank-logo.webp";
import zach from "../assets/images/partners/ZACH.webp";
import zhi from "../assets/images/partners/zhi.webp";
import zimtech from "../assets/images/partners/zimttech.webp";
import one from "../assets/images/1.png";

const HomePage = () => {
  const [isEhrModalOpen, setEhrModalOpen] = useState(false);

  useEffect(() => {
    if (!isEhrModalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setEhrModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isEhrModalOpen]);

  const partners = [
    { name: "BMGF", image: bmgf },
    { name: "PEPFAR", image: pepfar },
    { name: "CHAI", image: chai },
    { name: "ZIM-TTECH", image: zimtech },
    { name: "Cordaid", image: cordaid },
    { name: "EGPAF", image: egpaf },
    { name: "Global Fund", image: global },
    { name: "JF", image: jf },
    { name: "CDC", image: cdc },
    { name: "PSH", image: psh },
    { name: "UNDP", image: undp },
    { name: "UNICEF", image: unicef },
    { name: "WHO", image: who },
    { name: "World Bank", image: worldBank },
    { name: "ZACH", image: zach },
    { name: "ZHI", image: zhi },
  ];

  const techStack = [
    {
      name: "JavaScript",
      image: javascript,
    },
    {
      name: "Flutter",
      image: flutter,
    },
    {
      name: "HL7",
      image: hl7,
    },
    {
      name: "Dart",
      image: dart,
    },
    {
      name: "MySQL",
      image: mysql,
    },
    {
      name: "TypeScript",
      image: typescript,
    },
    {
      name: "DHIS2",
      image: dhis2,
    },
    {
      name: "Java",
      image: java,
    },
    {
      name: "Kafka",
      image: kafka,
    },
  ];

  const healthModules = [
    {
      category: "Core Services",
      items: [
        { name: "Client Registration", icon: <Users className="h-5 w-5" /> },
        {
          name: "General Consultation",
          icon: <Stethoscope className="h-5 w-5" />,
        },
        {
          name: "HIV Testing Services (HTS)",
          icon: <Clipboard className="h-5 w-5" />,
        },
        {
          name: "Antiretroviral Therapy (ART)",
          icon: <PillIcon className="h-5 w-5" />,
        },
        {
          name: "Pre-exposure prophylaxis (PrEP)",
          icon: <Thermometer className="h-5 w-5" />,
        },
        {
          name: "Sexually Transmitted Infections (STI)",
          icon: <Activity className="h-5 w-5" />,
        },
      ],
    },
    {
      category: "Maternal & Child Health",
      items: [
        { name: "Antenatal Care (ANC)", icon: <Heart className="h-5 w-5" /> },
        { name: "Labour and Delivery", icon: <Baby className="h-5 w-5" /> },
        {
          name: "Postnatal care (PNC)",
          icon: <Calendar className="h-5 w-5" />,
        },
        { name: "Family Planning", icon: <Users className="h-5 w-5" /> },
        {
          name: "Nutrition and Growth Monitoring",
          icon: <Activity className="h-5 w-5" />,
        },
        {
          name: "Integrated Management of Neonatal and Childhood Illness (IMNCI)",
          icon: <Baby className="h-5 w-5" />,
        },
      ],
    },
    {
      category: "Clinical & Support Services",
      items: [
        {
          name: "Tuberculosis (TB)",
          icon: <Stethoscope className="h-5 w-5" />,
        },
        {
          name: "Cervical cancer screening",
          icon: <Clipboard className="h-5 w-5" />,
        },
        {
          name: "Voluntary Medical Male Circumcision",
          icon: <Users className="h-5 w-5" />,
        },
        { name: "Pharmacy", icon: <PillIcon className="h-5 w-5" /> },
        {
          name: "Commodities Management",
          icon: <Clipboard className="h-5 w-5" />,
        },
        {
          name: "Vaccinations (ZEPI)",
          icon: <Thermometer className="h-5 w-5" />,
        },
      ],
    },
  ];

  const objectives = [
    {
      icon: <Heart className="h-8 w-8 text-white" />,
      title: "Patient Care",
      description:
        "Improve patient care and management through the continuum of care",
    },
    {
      icon: <Activity className="h-8 w-8 text-white" />,
      title: "Health Delivery System",
      description:
        "Increase efficiencies, improve quality of care, and reduce costs in the health delivery system",
    },
    {
      icon: <Bell className="h-8 w-8 text-white" />,
      title: "Information",
      description:
        "Collect, manage, utilize, and share information between all stakeholders",
    },
    {
      icon: <Users className="h-8 w-8 text-white" />,
      title: "Technology",
      description:
        "Work seamlessly with other ICT systems in the health delivery system",
    },
  ];

  // Structured data for SoftwareApplication
  const softwareApplicationData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Impilo Healthcare Ecosystem",
    applicationCategory: "HealthcareApplication",
    operatingSystem: "Web, Android",
    description: "Comprehensive healthcare ecosystem of integrated applications for managing patient data, clinical workflows, and healthcare delivery across Zimbabwe",
    url: "https://impilo.mohcc.gov.zw",
    author: {
      "@type": "Organization",
      name: "Ministry of Health and Child Care (MoHCC)",
      url: "https://www.mohcc.gov.zw",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1023",
    },
  };

  // Structured data for WebSite with search action
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Impilo Healthcare Ecosystem",
    url: "https://impilo.mohcc.gov.zw",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://impilo.mohcc.gov.zw/ecosystem?search={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Impilo - Healthcare Ecosystem in Zimbabwe | MoHCC"
        description="Impilo is a comprehensive healthcare ecosystem of integrated applications designed and developed by Zimbabweans for Zimbabwe's healthcare system, licensed under MoHCC."
        keywords="healthcare ecosystem, Zimbabwe, healthcare applications, EHR, telemedicine, MoHCC, medical software, Impilo apps, electronic health records, healthcare management system"
        canonical="/"
        structuredData={[softwareApplicationData, websiteData]}
      />

      <AnimatedHero />

      {/* Introduction Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                Revolutionizing Healthcare Delivery in Zimbabwe
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Impilo means life in IsiNdebele and health in IsiZulu. Our
                ecosystem of integrated healthcare applications has been designed and developed by a 100% Zimbabwean
                technical team, licensed under the Ministry of Health and Child
                Care (MoHCC).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-green-50 p-4 md:p-6 rounded-xl">
                  <div className="text-2xl md:text-3xl font-bold text-green-600 mb-2">
                    100%
                  </div>
                  <div className="text-gray-700">Zimbabwean Team</div>
                </div>
                <div className="bg-yellow-50 p-4 md:p-6 rounded-xl">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-600 mb-2">
                    24/7
                  </div>
                  <div className="text-gray-700">Support Available</div>
                </div>
              </div>
            </div>
            <div className="relative mt-8 md:mt-0">
              <img
                src={one}
                alt="Healthcare professionals using Impilo system in Zimbabwe"
                className="rounded-2xl shadow-2xl w-full"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -left-4 bg-white p-3 md:p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-3 md:gap-4">
                  <CheckCircle className="h-6 w-6 md:h-8 md:w-8 text-green-600" />
                  <div>
                    <div className="font-semibold">MoHCC Licensed</div>
                    <div className="text-xs md:text-sm text-gray-600">
                      Official Certification
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Overview Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              A Comprehensive Healthcare Ecosystem
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Impilo is more than a single application—it's an integrated ecosystem of healthcare solutions working together to transform healthcare delivery across Zimbabwe.
            </p>
            <Link
              to="/ecosystem"
              className="inline-block bg-green-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold 
                       hover:bg-green-700 transition-all transform hover:scale-105"
            >
              Explore All Applications →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div
              className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 cursor-pointer transition-transform transform hover:scale-[1.02] focus-within:scale-[1.02] focus:outline-none"
              role="button"
              tabIndex={0}
              onClick={() => setEhrModalOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setEhrModalOpen(true);
                }
              }}
              aria-haspopup="dialog"
              aria-expanded={isEhrModalOpen}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-3">Impilo EHR</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive Electronic Health Records system for managing patient data and clinical workflows
              </p>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                ✅ Live
              </span>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Telemedicine</h3>
              <p className="text-gray-600 mb-4">
                Enable remote healthcare consultations and virtual patient care delivery
              </p>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                🚀 Rolling Out
              </span>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Provider Registry</h3>
              <p className="text-gray-600 mb-4">
                Centralized registry of healthcare providers, facilities, and organizations
              </p>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                ✅ Live
              </span>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Port Health MIS</h3>
              <p className="text-gray-600 mb-4">
                Management system for port health operations and border health surveillance
              </p>
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                🔬 Pilot
              </span>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-indigo-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">MusheX Payments</h3>
              <p className="text-gray-600 mb-4">
                Healthcare payment processing and billing system integrated with Impilo
              </p>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                🚀 Rolling Out
              </span>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-teal-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Impilo Fundo</h3>
              <p className="text-gray-600 mb-4">
                Learning Management System for training healthcare workers and administrators
              </p>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                ✅ Live
              </span>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-cyan-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Analytics & Dashboards</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive analytics and visualization platform for healthcare data insights
              </p>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                ✅ Live
              </span>
            </div>
          </div>
        </div>
      </section>

      {isEhrModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ehr-modal-title"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setEhrModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 border-b border-gray-100">
              <div className="flex-1">
                <h2
                  id="ehr-modal-title"
                  className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
                >
                  Impilo EHR Health Modules
                </h2>
                <p className="text-base md:text-lg text-gray-600">
                  The Impilo EHR application provides a complete suite of healthcare management modules designed to power facilities across Zimbabwe.
                </p>
              </div>
              <div className="flex-shrink-0">
                <img
                  src={gih}
                  alt="Healthcare modules illustration"
                  className="rounded-2xl w-24 md:w-32"
                  loading="lazy"
                />
              </div>
              <button
                type="button"
                onClick={() => setEhrModalOpen(false)}
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                aria-label="Close Impilo EHR modules dialog"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 md:p-8 bg-gradient-to-br from-white to-gray-50 max-h-[70vh] overflow-y-auto">
              <div className="grid gap-6 md:grid-cols-3 md:gap-8">
                {healthModules.map((category, idx) => (
                  <div
                    key={idx}
                    className={`bg-white rounded-xl shadow-lg p-6 md:p-8 border-l-4 transition-all ${
                      idx === 0
                        ? "border-green-500"
                        : idx === 1
                        ? "border-yellow-500"
                        : "border-red-500"
                    }`}
                  >
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
                      {category.category}
                    </h3>
                    <div className="space-y-3 md:space-y-4">
                      {category.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex items-center gap-3 text-gray-700"
                        >
                          <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                            {item.icon}
                          </div>
                          <span className="text-sm md:text-base">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Objectives */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-green-900 to-green-800 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Objectives
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              Driving healthcare innovation and accessibility across Zimbabwe
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
            {objectives.map((objective, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-6 md:p-8 hover:bg-white/20 transition-all border border-white/20"
              >
                <div className="bg-white/10 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mb-4 md:mb-6">
                  {objective.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-3 md:mb-4">
                  {objective.title}
                </h3>
                <p className="text-sm md:text-base text-white/90">
                  {objective.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack - Animated with Larger Images */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-white to-green-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built with Modern Technology
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Powered by industry-leading technologies for optimal performance
            </p>
          </motion.div>

          <div className="relative">
            <div className="flex overflow-hidden">
              <div className="animate-scroll-left flex gap-8 py-4">
                {[...techStack, ...techStack].map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="flex-shrink-0 w-64 h-64 bg-white rounded-xl p-8 shadow-lg" // Increased from w-48 h-48
                  >
                    <div className="h-full flex flex-col items-center justify-center gap-4">
                      <img
                        src={tech.image}
                        alt={`${tech.name} logo`}
                        className="h-32 w-32 object-contain" // Increased from h-16 w-16
                        loading="lazy"
                      />
                      <p className="text-center font-semibold text-gray-900 text-lg">
                        {" "}
                        {/* Increased text size */}
                        {tech.name}
                      </p>
                      <motion.div
                        className="w-full h-1 bg-green-500 rounded"
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Partners - Interactive Carousel */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-red-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Partners
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Collaborating with leading organizations to improve healthcare in
              Zimbabwe
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow:
                    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                }}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden p-8 md:p-10 group min-h-[160px] flex items-center justify-center">
                  <img
                    src={partner.image}
                    alt={`${partner.name} logo`}
                    className="w-full max-w-[200px] h-[80px] md:h-[100px] object-contain transition-all duration-300 hover:grayscale filter-none"
                    loading="lazy"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-yellow-500"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                  <div className="absolute bottom-2 text-sm text-gray-600 text-center w-full">
                    {partner.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-green-900 to-green-800 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-12 border-2 md:border-4 border-white">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
              Explore the Impilo Ecosystem
            </h2>
            <p className="text-lg md:text-xl text-white mb-6 md:mb-8">
              Discover all applications in the Impilo ecosystem, their features, deployment status, and latest updates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/ecosystem"
                className="inline-block bg-white text-green-800 px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold 
                         hover:bg-green-50 transition-all transform hover:scale-105"
              >
                View All Applications
              </Link>
              <Link
                to="/community#join"
                className="inline-block bg-green-900 text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold 
                         hover:bg-green-950 transition-all transform hover:scale-105 border-2 border-white"
              >
                Join the Community
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Add these styles to your global CSS */}
      <style>
        {`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .animate-scroll-left {
            animation: scroll 30s linear infinite;
          }

          .animate-scroll-left:hover {
            animation-play-state: paused;
          }
        `}
      </style>
    </div>
  );
};

export default HomePage;
