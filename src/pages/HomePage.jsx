import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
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
} from "lucide-react";
import GatewayHero from "./GatewayHero";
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
import one from "../assets/images/1.webp";

const HomePage = () => {
  const partners = [
    { name: "BMGF", image: bmgf },
    { name: "PEPFAR", image: pepfar },
    { name: "CHAI", image: chai },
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
    { name: "ZIMTECH", image: zimtech },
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

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Impilo — Zimbabwe&apos;s National Health Operating System</title>
        <meta
          name="description"
          content="Impilo means health. Impilo means life. Health. Life. Connected. — the front door to Zimbabwe's National Health Operating System: information, training, resources and support, led by the Ministry of Health and Child Care."
        />
        <meta
          name="keywords"
          content="Impilo, Zimbabwe, National Health Operating System, MoHCC, telemedicine, electronic health records, health services, e-learning, interoperability"
        />
        <link rel="canonical" href="https://impilo.mohcc.gov.zw" />
        <meta
          property="og:title"
          content="Impilo - Healthcare Management System in Zimbabwe"
        />
        <meta
          property="og:description"
          content="Comprehensive healthcare management system designed and developed by Zimbabweans for Zimbabwe's healthcare system."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://impilo.mohcc.gov.zw" />
      </Helmet>

      <GatewayHero />

      {/* Introduction Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                Zimbabwe&apos;s National Health Operating System
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Impilo means life in IsiNdebele and health in IsiZulu. More than an electronic
                health record, Impilo is the operating system of a nation&apos;s health — connecting
                care, telemedicine, registries, learning, diagnostics, public health programmes,
                citizen services and health system intelligence. Designed and developed by a 100%
                Zimbabwean team and led by the Ministry of Health and Child Care (MoHCC).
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

      {/* Modules Grid */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Health Modules
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4">
              Our integrated system provides a complete suite of healthcare
              management modules
              <img
                src={gih}
                alt="Healthcare modules illustration"
                className="rounded-2xl w-24 md:w-32"
                loading="lazy"
              />
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 md:gap-8">
            {healthModules.map((category, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all 
                ${
                  idx === 0
                    ? "border-l-4 border-green-500"
                    : idx === 1
                    ? "border-l-4 border-yellow-500"
                    : "border-l-4 border-red-500"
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
      </section>

      {/* Objectives */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-yellow-400 to-green-600 relative overflow-hidden">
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
      <section className="py-12 md:py-24 bg-gradient-to-br from-yellow-500 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-12 border-2 md:border-4 border-white">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
              Join Our Open Source Community
            </h2>
            <p className="text-lg md:text-xl text-white mb-6 md:mb-8">
              Contribute to an Electronic Health Record Management System with
              the potential to help improve lives in Zimbabwe
            </p>
            <Link
              to="/community"
              className="inline-block bg-white text-green-800 px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold 
                       hover:bg-yellow-50 transition-all transform hover:scale-105"
            >
              Get Involved
            </Link>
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
