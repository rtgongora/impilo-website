/* eslint-disable react/no-unescaped-entities */
import {
  Users,
  Code,
  MessageSquare,
  Heart,
  Building,
  Users2,
  Landmark,
  UserCircle,
  UserCheck,
} from "lucide-react";
import PageLayout from "../components/PageLayout";
import cop from "../assets/images/partners/community/cop.webp";
// import SignupForm from "../pages/CommunityOfPractiseSignUp"; // Import the new SignupForm component

import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const Community = () => {
  const communityFeatures = [
    {
      icon: <Code className="h-8 w-8 text-green-600" />,
      title: "Open Source",
      description:
        "Contribute to our codebase and help improve healthcare delivery",
      color: "border-l-4 border-green-500",
    },
    {
      icon: <Users className="h-8 w-8 text-yellow-600" />,
      title: "Join the Team",
      description:
        "Work with other developers, designers, and healthcare professionals",
      color: "border-l-4 border-yellow-500",
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-red-600" />,
      title: "Discussion Forums",
      description: "Engage in discussions about healthcare technology",
      color: "border-l-4 border-red-500",
    },
    {
      icon: <Heart className="h-8 w-8 text-green-600" />,
      title: "Make an Impact",
      description: "Help improve healthcare delivery in Zimbabwe",
      color: "border-l-4 border-green-500",
    },
  ];

  const copOpportunities = [
    {
      title: "Enhanced Data Integration",
      description:
        "Standardising processes for confirming data completeness and accuracy provides an opportunity to significantly enhance data utilisation and its seamless integration with other systems.",
      color: "border-l-4 border-green-500 bg-green-50",
    },
    {
      title: "Sustainable Infrastructure",
      description:
        "Ensuring that technology and methodologies are sustainable, reliable, and secure paves the way for more consistent and effective approaches to testing and deploying technologies.",
      color: "border-l-4 border-yellow-500 bg-yellow-50",
    },
    {
      title: "Human Resources",
      description:
        "Supporting skills development for the software developers and support staff bolsters consistent support and adoption of the system.",
      color: "border-l-4 border-red-500 bg-red-50",
    },
    {
      title: "Governance Foundation",
      description:
        "Supporting the development of an enabling environment for the Impilo EHR requires a clear pathway built through leadership, governance, strategy, investment, and compliance.",
      color: "border-l-4 border-green-500 bg-green-50",
    },
    {
      title: "Global Good",
      description:
        "Promoting Impilo as a Global Good offers the chance to not just elevate its status but to also ensure its sustainability, development, and adoption, initially in Zimbabwe and subsequently in other countries.",
      color: "border-l-4 border-yellow-500 bg-yellow-50",
    },
  ];

  const stakeholderGroups = [
    {
      icon: <Building className="h-6 w-6 text-green-600" />,
      title: "Academic Institutions",
      description:
        "Universities, institutes, and research groups with interest in health technology and informatics.",
      color: "border-l-4 border-green-500",
    },
    {
      icon: <Users2 className="h-6 w-6 text-yellow-600" />,
      title: "Funders and Partners",
      description:
        "Organisations that wish to use Impilo at their facilities or provide resources to improve or expand Impilo's functionality.",
      color: "border-l-4 border-yellow-500",
    },
    {
      icon: <Landmark className="h-6 w-6 text-red-600" />,
      title: "Government Ministries",
      description:
        "Governmental units whose role includes work to support and implement Impilo and other technologies to improve healthcare quality.",
      color: "border-l-4 border-red-500",
    },
    {
      icon: <UserCircle className="h-6 w-6 text-green-600" />,
      title: "Individual Contributors",
      description:
        "Individuals with skills in technology, healthcare, and health records interested in supporting locally-developed open-source software.",
      color: "border-l-4 border-green-500",
    },
    {
      icon: <UserCheck className="h-6 w-6 text-yellow-600" />,
      title: "End Users",
      description:
        "Service providers, staff, managers, decision-makers, and anyone else who accesses its data or uses Impilo for clinical data entry.",
      color: "border-l-4 border-yellow-500",
    },
  ];

  return (
    <PageLayout
      title="Community of Practice"
      description="Join our growing community of healthcare innovators"
    >
      <Helmet>
        <title>Impilo Community - Join Healthcare Innovators in Zimbabwe</title>
        <meta
          name="description"
          content="Join Impilo's community of healthcare innovators. Contribute to Zimbabwe's leading open-source healthcare management system and make a real impact."
        />
        <meta
          name="keywords"
          content="healthcare community, open source healthcare, Zimbabwe healthcare, Impilo community, health technology, Community of Practice"
        />
        <link rel="canonical" href="https://impilo.mohcc.gov.zw" />
        <meta
          property="og:title"
          content="Join Impilo's Healthcare Innovation Community"
        />
        <meta
          property="og:description"
          content="Be part of Zimbabwe's healthcare revolution. Join developers, healthcare professionals, and innovators in our community."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://impilo.mohcc.gov.zw" />
      </Helmet>

      <div className="py-12 md:py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Community Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-20"
          >
            {communityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className={`bg-white rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 ${feature.color} transform hover:-translate-y-1`}
              >
                <div className="mb-4">{feature.icon}</div>
                <h2 className="text-xl font-bold mb-2">{feature.title}</h2>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Community of Practice Overview with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
                  Community of Practice (CoP)
                </h2>
                <p className="text-base md:text-lg mb-6 text-gray-700 leading-relaxed">
                  The Community of Practice comprises key stakeholders
                  addressing critical challenges and opportunities for the
                  Impilo open-source software community. Our focus is on
                  national scale-up and adoption of patient-level data tools to
                  improve healthcare delivery across diverse country contexts.
                </p>
              </div>
              <div className="relative">
                <img
                  src={cop}
                  alt="Impilo Community of Practice"
                  className="rounded-xl shadow-2xl w-full transform hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-500/10 to-yellow-500/10 hover:opacity-0 transition-opacity duration-300" />
              </div>
            </div>

            {/* Rest of the CoP section */}
            {/* Key Opportunities */}
            <h3 className="text-2xl font-bold mb-6 text-gray-800">
              Key Opportunities
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
              {copOpportunities.map((opportunity, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`rounded-lg shadow-md p-6 ${opportunity.color} transform hover:-translate-y-1 transition-all duration-300`}
                >
                  <h4 className="text-xl font-semibold mb-3 text-gray-800">
                    {opportunity.title}
                  </h4>
                  <p className="text-gray-600">{opportunity.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Stakeholder Groups */}
            <h3 className="text-2xl font-bold mb-6 text-gray-800">
              Our Stakeholders
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
              {stakeholderGroups.map((group, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md ${group.color} transform hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="flex-shrink-0">{group.icon}</div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">
                      {group.title}
                    </h4>
                    <p className="text-gray-600">{group.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ZimHIE Subgroup */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-xl p-6 md:p-8 mb-16 border-l-4 border-green-500 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                ZimHIE Subgroup
              </h3>
              <p className="text-gray-700 mb-6">
                A specialized subgroup focused on implementing and maintaining a
                health information exchange for digital systems in the country,
                consisting of key stakeholders including the MoHCC, implementing
                partners, and funders.
              </p>
              <h4 className="text-xl font-semibold mb-4 text-gray-800">
                Objectives:
              </h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Have a public forum for sharing the HIE roadmap and progress
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Share technology assessments and selection decision making
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Encourage and facilitate cross-partner collaboration
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Receive updates from various key players
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Identify gaps related to implementing HIE processes and
                  tooling
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  Pursue relevant funding opportunities
                </li>
              </ul>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20"
          >
            {/* <SignupForm /> */}
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Join the Community of Practice
              </h2>
              <p className="text-base md:text-lg mb-6 text-gray-700 leading-relaxed">
                Fill out the form below to become part of our growing network of
                healthcare innovators.
              </p>
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLScX1Amv_4i-2oGdUBGL_HmxSJQAbh7J5O5UXNqwu5u5eXuL-w/viewform?embedded=true"
                width="940"
                height="1496"
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
              >
                Loading…
              </iframe>
            </div>
          </motion.div>

          {/* Get Involved Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-yellow-500 to-green-600 rounded-xl md:rounded-2xl p-8 md:p-12 text-white text-center border-2 md:border-4 border-white shadow-xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              Get Involved Today
            </h2>
            <p className="text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
              Whether you're a developer, healthcare professional, or
              enthusiast, there's a place for you in our community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-white text-green-600 px-6 md:px-8 py-3 rounded-full hover:bg-green-50 transition-colors duration-300 border-2 border-green-200"
                >
                  Contact Us
                </motion.button>
              </Link>
              {/* <motion.button
                whileHover={{ scale: 1.05 }}
                className="border-2 border-white text-white px-6 md:px-8 py-3 rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                View GitHub
              </motion.button> */}
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Community;
