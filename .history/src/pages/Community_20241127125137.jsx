import { Users, Code, MessageSquare, Heart, Building, Users2, Landmark, UserCircle, UserCheck } from 'lucide-react';
import PageLayout from '../components/PageLayout';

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

  const copOpportunities = [
    {
      title: "Enhanced Data Integration",
      description: "Standardising processes for confirming data completeness and accuracy provides an opportunity to significantly enhance data utilisation and its seamless integration with other systems."
    },
    {
      title: "Sustainable Infrastructure",
      description: "Ensuring that technology and methodologies are sustainable, reliable, and secure paves the way for more consistent and effective approaches to testing and deploying technologies."
    },
    {
      title: "Human Resources",
      description: "Supporting skills development for the software developers and support staff bolsters consistent support and adoption of the system."
    },
    {
      title: "Governance Foundation",
      description: "Supporting the development of an enabling environment for the Impilo EHR requires a clear pathway built through leadership, governance, strategy, investment, and compliance."
    },
    {
      title: "Global Good",
      description: "Promoting Impilo as a Global Good offers the chance to not just elevate its status but to also ensure its sustainability, development, and adoption, initially in Zimbabwe and subsequently in other countries."
    }
  ];

  const stakeholderGroups = [
    {
      icon: <Building className="h-6 w-6 text-green-600" />,
      title: "Academic Institutions",
      description: "Universities, institutes, and research groups with interest in health technology and informatics."
    },
    {
      icon: <Users2 className="h-6 w-6 text-green-600" />,
      title: "Funders and Partners",
      description: "Organisations that wish to use Impilo at their facilities or provide resources to improve or expand Impilo's functionality."
    },
    {
      icon: <Landmark className="h-6 w-6 text-green-600" />,
      title: "Government Ministries",
      description: "Governmental units whose role includes work to support and implement Impilo and other technologies to improve healthcare quality."
    },
    {
      icon: <UserCircle className="h-6 w-6 text-green-600" />,
      title: "Individual Contributors",
      description: "Individuals with skills in technology, healthcare, and health records interested in supporting locally-developed open-source software."
    },
    {
      icon: <UserCheck className="h-6 w-6 text-green-600" />,
      title: "End Users",
      description: "Service providers, staff, managers, decision-makers, and anyone else who accesses its data or uses Impilo for clinical data entry."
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

          {/* Community of Practice Overview */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-6">Community of Practice (CoP)</h2>
            <p className="text-lg mb-8 text-gray-700">
              The Community of Practice comprises key stakeholders addressing critical challenges and opportunities 
              for the Impilo open-source software community. Our focus is on national scale-up and adoption of 
              patient-level data tools to improve healthcare delivery across diverse country contexts.
            </p>

            {/* Key Opportunities */}
            <h3 className="text-2xl font-bold mb-6">Key Opportunities</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {copOpportunities.map((opportunity, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <h4 className="text-xl font-semibold mb-3 text-green-700">{opportunity.title}</h4>
                  <p className="text-gray-600">{opportunity.description}</p>
                </div>
              ))}
            </div>

            {/* Stakeholder Groups */}
            <h3 className="text-2xl font-bold mb-6">Our Stakeholders</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {stakeholderGroups.map((group, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow">
                  <div className="flex-shrink-0">
                    {group.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">{group.title}</h4>
                    <p className="text-gray-600">{group.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* ZimHIE Subgroup */}
            <div className="bg-green-50 rounded-xl p-8 mb-16">
              <h3 className="text-2xl font-bold mb-4">ZimHIE Subgroup</h3>
              <p className="text-gray-700 mb-6">
                A specialized subgroup focused on implementing and maintaining a health information exchange 
                for digital systems in the country, consisting of key stakeholders including the MoHCC, 
                implementing partners, and funders.
              </p>
              <h4 className="text-xl font-semibold mb-4">Objectives:</h4>
              <ul className="space-y-3 text-gray-700">
                <li>• Have a public forum for sharing the HIE roadmap and progress</li>
                <li>• Share technology assessments and selection decision making</li>
                <li>• Encourage and facilitate cross-partner collaboration</li>
                <li>• Receive updates from various key players</li>
                <li>• Identify gaps related to implementing HIE processes and tooling</li>
                <li>• Pursue relevant funding opportunities</li>
              </ul>
            </div>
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