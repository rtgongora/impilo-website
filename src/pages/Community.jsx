/* eslint-disable react/no-unescaped-entities */
import PageLayout from '../components/PageLayout';
import { Users, Code, MessageSquare, Heart } from 'lucide-react';

const Community = () => {
  const communityFeatures = [
    {
      icon: <Code className="h-8 w-8 text-green-600" />,
      title: "Open Source",
      description: "Contribute to our codebase and help improve healthcare delivery"
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Join the Team",
      description: "Work with other developers, designers, and healthcare professionals"
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-green-600" />,
      title: "Discussion Forums",
      description: "Engage in discussions about healthcare technology"
    },
    {
      icon: <Heart className="h-8 w-8 text-green-600" />,
      title: "Make an Impact",
      description: "Help improve healthcare delivery in Zimbabwe"
    }
  ];

  return (
    <PageLayout
      title="Community"
      description="Join our growing community of healthcare innovators"
    >
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Community Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {communityFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Get Involved Section */}
          <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-2xl p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-6">Get Involved Today</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Whether you're a developer, healthcare professional, or enthusiast, there's a place for you in our community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-green-800 px-8 py-3 rounded-full hover:bg-green-50">
                Join Discord
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white/10">
                View GitHub
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Community;