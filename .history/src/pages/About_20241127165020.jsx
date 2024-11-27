/* eslint-disable react/no-unescaped-entities */
import PageLayout from "../components/PageLayout";
import { Activity, Target, Cloud, Shield } from "lucide-react";

const About = () => {
  const objectives = [
    {
      icon: <Activity className="h-8 w-8 text-green-600" />,
      title: "Patient Care",
      description:
        "Improve patient care and management through the continuum of care",
      color: "border-l-4 border-green-500 bg-green-50",
    },
    {
      icon: <Target className="h-8 w-8 text-yellow-600" />,
      title: "Health Delivery System",
      description:
        "Increase efficiencies, improve quality of care, and reduce costs",
      color: "border-l-4 border-yellow-500 bg-yellow-50",
    },
    {
      icon: <Cloud className="h-8 w-8 text-red-600" />,
      title: "Information Management",
      description:
        "Enable collaboration between all stakeholders in healthcare delivery",
      color: "border-l-4 border-red-500 bg-red-50",
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Technology Integration",
      description: "Seamlessly integrate with existing healthcare ICT systems",
      color: "border-l-4 border-green-500 bg-green-50",
    },
  ];

  return (
    <PageLayout
      title="About Impilo"
      description="Empowering Healthcare in Zimbabwe"
    >
      <div className="py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission Statement */}
          <div className="max-w-3xl mx-auto text-center mb-20">
            <div className="max-w-3xl mx-auto bg-gradient-to-r from-green-50 via-white to-red-50 rounded-2xl shadow-lg p-8 border-l-4 border-r-4 border-green-500 my-12">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                What is Impilo
              </h2>
              <p className="text-lg text-gray-600 text-center leading-relaxed">
                Impilo means life in IsiNdebele and health in IsiZulu. Our
                electronic health record (EHR) system is designed specifically
                for Zimbabwe's healthcare landscape by a 100% Zimbabwean
                technical team under the Ministry of Health and Child Care
                (MoHCC).
              </p>
            </div>
          </div>

          {/* Objectives */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {objectives.map((objective, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg p-8 ${objective.color} transform hover:-translate-y-1 transition-all duration-300`}
              >
                <div
                  className={`h-12 w-12 rounded-full flex items-center justify-center mb-4 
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
                <h3 className="text-xl font-bold mb-2">{objective.title}</h3>
                <p className="text-gray-600">{objective.description}</p>
              </div>
            ))}
          </div>

          {/* Team Section */}
          <div className="bg-gradient-to-br from-white-50 to-yellow-50 rounded-2xl p-12 border-l-4 border-green-500">
            <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((_, index) => (
                <div
                  key={index}
                  className={`text-center bg-white p-6 rounded-xl shadow-md transform hover:-translate-y-1 transition-all duration-300
                  ${
                    index === 0
                      ? "border-l-4 border-green-500"
                      : index === 1
                      ? "border-l-4 border-yellow-500"
                      : "border-l-4 border-red-500"
                  }`}
                >
                  <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4">
                    <img
                      src="/api/placeholder/128/128"
                      alt="Team member"
                      className="rounded-full"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">
                    Team Member {index + 1}
                  </h3>
                  <p className="text-gray-600">Position</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default About;
