import PageLayout from '../components/PageLayout';
import { FileText, Book, Code, Settings } from 'lucide-react';

const Documentation = () => {
  const docSections = [
    {
      icon: <FileText className="h-6 w-6 text-green-600" />,
      title: "Getting Started",
      links: [
        "Quick Start Guide",
        "Installation",
        "Basic Configuration",
        "First Steps"
      ],
      color: "border-l-4 border-green-500 bg-green-50"
    },
    {
      icon: <Book className="h-6 w-6 text-yellow-600" />,
      title: "User Guides",
      links: [
        "Patient Management",
        "Clinical Services",
        "Pharmacy Module",
        "Reports & Analytics"
      ],
      color: "border-l-4 border-yellow-500 bg-yellow-50"
    },
    {
      icon: <Code className="h-6 w-6 text-red-600" />,
      title: "API Reference",
      links: [
        "Authentication",
        "Endpoints",
        "Data Models",
        "Integration Guide"
      ],
      color: "border-l-4 border-red-500 bg-red-50"
    },
    {
      icon: <Settings className="h-6 w-6 text-green-600" />,
      title: "Configuration",
      links: [
        "System Settings",
        "User Management",
        "Security",
        "Customization"
      ],
      color: "border-l-4 border-green-500 bg-green-50"
    }
  ];

  return (
    <PageLayout
      title="Documentation"
      description="Everything you need to implement and use Impilo EHR"
    >
      <div className="py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-16">
            <div className="relative">
              <input
                type="text"
                placeholder="Search documentation..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600"
              />
            </div>
          </div>

          {/* Documentation Sections */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {docSections.map((section, index) => (
              <div key={index} className={`bg-white rounded-xl shadow-lg p-8 ${section.color} transform hover:-translate-y-1 transition-all duration-300`}>
                <div className={`h-12 w-12 rounded-full flex items-center justify-center mb-6 
                  ${index % 4 === 0 ? 'bg-green-100' : 
                    index % 4 === 1 ? 'bg-yellow-100' : 
                    index % 4 === 2 ? 'bg-red-100' : 
                    'bg-green-100'}`}>
                  {section.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className={`text-gray-600 hover:${
                        index % 4 === 0 ? 'text-green-600' :
                        index % 4 === 1 ? 'text-yellow-600' :
                        index % 4 === 2 ? 'text-red-600' :
                        'text-green-600'
                      } hover:underline`}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Additional Resources */}
          <div className="mt-16 bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-12 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-center mb-8">Additional Resources</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <a href="#" className="block p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 transform hover:-translate-y-1">
                <h3 className="text-lg font-semibold mb-2">Video Tutorials</h3>
                <p className="text-gray-600">Learn through step-by-step video guides</p>
              </a>
              <a href="#" className="block p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 border-l-4 border-yellow-500 transform hover:-translate-y-1">
                <h3 className="text-lg font-semibold mb-2">Code Examples</h3>
                <p className="text-gray-600">Practical implementation examples</p>
              </a>
              <a href="#" className="block p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 border-l-4 border-red-500 transform hover:-translate-y-1">
                <h3 className="text-lg font-semibold mb-2">Community Forums</h3>
                <p className="text-gray-600">Get help from the community</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Documentation;