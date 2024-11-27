import { Link } from "react-router-dom";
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
import AnimatedHero from "./AnimatedHero";
import javascript from '../assets/images/JavaScript.png';
import flutter from '../assets/images/Flutter.png';
import hl7 from '../assets/images/HL7.png';
import dart from '../assets/images/Dart.png';
import mysql from '../assets/images/MySQL.png';
import typescript from '../assets/images/global.png';
import dhis2 from '../assets/images/DHIS2.png';
import java from '../assets/images/Java.png';

const HomePage = () => {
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
        {
          name: "Nutrition and Growth Monitoring",
          icon: <Activity className="h-5 w-5" />,
        },
        { name: "Family Planning", icon: <Users className="h-5 w-5" /> },
        {
          name: "Vaccinations (ZEPI)",
          icon: <Thermometer className="h-5 w-5" />,
        },
      ],
    },
    {
      category: "Specialized Care",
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
        { name: "IMNCI", icon: <Baby className="h-5 w-5" /> },
      ],
    },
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
      {/* Hero Section with Animation */}
      <AnimatedHero />

      {/* Introduction */}
      <section className="py-24 bg-gradient-to-br from-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Revolutionizing Healthcare Management in Zimbabwe
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Impilo means life in IsiNdebele and health in IsiZulu. Our
                system has been designed and developed by a 100% Zimbabwean
                technical team, licensed under the Ministry of Health and Child
                Care (MoHCC).
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-green-50 p-6 rounded-xl">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    100%
                  </div>
                  <div className="text-gray-700">Zimbabwean Team</div>
                </div>
                <div className="bg-yellow-50 p-6 rounded-xl">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">
                    24/7
                  </div>
                  <div className="text-gray-700">Support Available</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/src/assets/images/1.png"
                alt="Healthcare in Zimbabwe"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="font-semibold">MoHCC Licensed</div>
                    <div className="text-sm text-gray-600">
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
      <section className="py-24 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Health Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto flex items-center">
              Our integrated system provides a complete suite of healthcare
              management modules
              <img
                src="/src/assets/images/hea.gif"
                alt="Healthcare in Zimbabwe"
                className="rounded-2xl"
              />
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {healthModules.map((category, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all 
                ${
                  idx === 0
                    ? "border-l-4 border-green-500"
                    : idx === 1
                    ? "border-l-4 border-yellow-500"
                    : "border-l-4 border-red-500"
                }`}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                        {item.icon}
                      </div>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-24 bg-gradient-to-br from-yellow-400 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/api/placeholder/1920/1080"
            alt="Pattern"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Objectives
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Driving healthcare innovation and accessibility across Zimbabwe
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {objectives.map((objective, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-8 hover:bg-white/20 transition-all border border-white/20"
              >
                <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  {objective.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {objective.title}
                </h3>
                <p className="text-white/90">{objective.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-gradient-to-br from-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Built with Modern Technology
            </h2>
            <p className="text-xl text-gray-600">
              Powered by industry-leading technologies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className={`p-8 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-1 duration-300
              ${
                index % 3 === 0
                  ? "bg-green-50 border-l-4 border-green-500"
                  : index % 3 === 1
                  ? "bg-yellow-50 border-l-4 border-yellow-500"
                  : "bg-red-50 border-l-4 border-red-500"
              }`}
              >
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="h-12 mx-auto mb-4"
                />
                <p className="text-center font-semibold text-gray-900">
                  {tech.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-24 bg-gradient-to-br from-red-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Partners
            </h2>
            <p className="text-xl text-gray-600">
              Working together to improve healthcare in Zimbabwe
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Global-Fund",
              "PEPFAR",
              "CDC",
              "BMGF",
              "ZIMTTECH",
              "UNDP",
              "WHO",
              "UNICEF",
            ].map((partner, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition-all"
              >
                <img
                  src={`/src/assets/images/${partner}.png`}
                  alt={partner}
                  className="h-12 mx-auto grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-br from-yellow-500 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border-4 border-white">
            <h2 className="text-4xl font-bold text-white mb-6">
              Join Our Open Source Community
            </h2>
            <p className="text-xl text-white mb-8">
              Contribute to an Electronic Health Record Management System with
              the potential to help improve lives in Zimbabwe
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/community"
                className="bg-white text-green-800 px-8 py-4 rounded-full text-lg font-semibold 
                         hover:bg-yellow-50 transition-all transform hover:scale-105"
              >
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
