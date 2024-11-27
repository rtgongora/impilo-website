/* eslint-disable react/no-unescaped-entities */
import PageLayout from '../components/PageLayout';
import { Activity, Target, Cloud, Shield } from 'lucide-react';

const About = () => {
  const objectives = [
    {
      icon: <Activity className="h-8 w-8" />,
      title: "Patient Care",
      description: "Improve patient care and management through the continuum of care"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Health Delivery System",
      description: "Increase efficiencies, improve quality of care, and reduce costs"
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Information Management",
      description: "Enable collaboration between all stakeholders in healthcare delivery"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Technology Integration",
      description: "Seamlessly integrate with existing healthcare ICT systems"
    }
  ];

  return (
    <PageLayout
      title="About Impilo"
      description="Empowering Healthcare in Zimbabwe"
    >
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission Statement */}
          <div className="max-w-3xl mx-auto text-center mb-20">
            <p className="text-xl text-gray-600 leading-relaxed">
              Impilo means life in IsiNdebele and health in IsiZulu. Our electronic health record (EHR) system is designed 
              specifically for Zimbabwe's healthcare landscape by a 100% Zimbabwean technical team under the Ministry of 
              Health and Child Care (MoHCC).
            </p>
          </div>

          {/* Objectives */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {objectives.map((objective, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  {objective.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{objective.title}</h3>
                <p className="text-gray-600">{objective.description}</p>
              </div>
            ))}
          </div>

          {/* Team Section */}
          <div className="bg-gray-50 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="text-center">
                  <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4">
                    <img src="/api/placeholder/128/128" alt="Team member" className="rounded-full" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">Team Member {index + 1}</h3>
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