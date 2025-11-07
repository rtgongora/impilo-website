import { useState } from "react";
import { ExternalLink, Code, Server, BookOpen, Shield, CheckCircle, Copy, Eye } from "lucide-react";
import { roleLadder } from "../../data/copRules";

const AccessLinks = ({ userData, userRole }) => {
  const [copiedLink, setCopiedLink] = useState(null);

  // Role-based access links
  const getAccessLinks = (role) => {
    const baseLinks = {
      viewer: [
        {
          name: "Documentation Repository",
          url: "https://github.com/impilo/docs",
          description: "Read-only access to documentation and guides",
          icon: <BookOpen className="h-5 w-5" />,
          type: "repository"
        }
      ],
      contributor: [
        {
          name: "Documentation Repository",
          url: "https://github.com/impilo/docs",
          description: "Contribute to documentation and translations",
          icon: <BookOpen className="h-5 w-5" />,
          type: "repository"
        },
        {
          name: "Issue Tracker",
          url: "https://github.com/impilo/impilo/issues",
          description: "Report issues and participate in discussions",
          icon: <Code className="h-5 w-5" />,
          type: "repository"
        },
        {
          name: "Test Sandbox",
          url: "https://sandbox.impilo.mohcc.gov.zw",
          description: "Access to testing environment",
          icon: <Server className="h-5 w-5" />,
          type: "sandbox"
        }
      ],
      maintainer: [
        {
          name: "Main Repository",
          url: "https://github.com/impilo/impilo",
          description: "Full access to main codebase",
          icon: <Code className="h-5 w-5" />,
          type: "repository"
        },
        {
          name: "Documentation Repository",
          url: "https://github.com/impilo/docs",
          description: "Manage documentation and guides",
          icon: <BookOpen className="h-5 w-5" />,
          type: "repository"
        },
        {
          name: "Development Sandbox",
          url: "https://dev-sandbox.impilo.mohcc.gov.zw",
          description: "Full access to development environment",
          icon: <Server className="h-5 w-5" />,
          type: "sandbox"
        },
        {
          name: "Test Sandbox",
          url: "https://sandbox.impilo.mohcc.gov.zw",
          description: "Access to testing environment",
          icon: <Server className="h-5 w-5" />,
          type: "sandbox"
        }
      ]
    };
    return baseLinks[role] || baseLinks.viewer;
  };

  const accessLinks = getAccessLinks(userRole);

  const handleCopyLink = (url, linkName) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(linkName);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Step 5: Access Links</h2>
          <div className="flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            <Shield className="h-4 w-4 mr-1" />
            {roleLadder[userRole]?.label || "Viewer"}
          </div>
        </div>
        <p className="text-gray-600">
          Welcome to the Impilo Community of Practice! Here are your role-based access links.
        </p>
      </div>

      {/* Success Message */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
        <div className="flex items-start">
          <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
          <div className="flex-1">
            <h3 className="font-semibold text-green-900 mb-2">
              Onboarding Complete!
            </h3>
            <p className="text-sm text-green-800">
              You have successfully completed all steps of the Community of Practice onboarding process.
              Your role has been assigned and you now have access to the following resources.
            </p>
          </div>
        </div>
      </div>

      {/* Access Links Grid */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Access Links</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {accessLinks.map((link, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:border-green-500 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${
                    link.type === "repository" 
                      ? "bg-blue-100 text-blue-600" 
                      : "bg-green-100 text-green-600"
                  }`}>
                    {link.icon}
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold text-gray-900">{link.name}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      link.type === "repository" 
                        ? "bg-blue-50 text-blue-700" 
                        : "bg-green-50 text-green-700"
                    }`}>
                      {link.type === "repository" ? "Repository" : "Sandbox"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleCopyLink(link.url, link.name)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  title="Copy link"
                >
                  {copiedLink === link.name ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-600 mb-3">{link.description}</p>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
              >
                Open Link <ExternalLink className="h-4 w-4 ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Role Information */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-gray-900 mb-2">Your Role: {roleLadder[userRole]?.label}</h4>
        <p className="text-sm text-gray-700 mb-3">{roleLadder[userRole]?.description}</p>
        <div className="text-xs text-gray-600">
          <p className="font-medium mb-1">You can:</p>
          <ul className="space-y-1">
            {userRole === "viewer" && (
              <>
                <li>• View documentation and resources</li>
                <li>• Access public repositories (read-only)</li>
              </>
            )}
            {userRole === "contributor" && (
              <>
                <li>• Contribute to documentation and translations</li>
                <li>• Participate in issue discussions</li>
                <li>• Access test sandbox environment</li>
                <li>• Submit pull requests for review</li>
              </>
            )}
            {userRole === "maintainer" && (
              <>
                <li>• Manage repositories and codebase</li>
                <li>• Review and merge contributions</li>
                <li>• Access development and test sandboxes</li>
                <li>• Coordinate projects and releases</li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Next Steps</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Explore the repositories and documentation</li>
          <li>• Join community discussions and forums</li>
          <li>• Check out contribution opportunities</li>
          <li>• Review the Member Directory</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between pt-6 mt-6 border-t border-gray-200">
        <button
          onClick={() => window.location.href = "/community#contribute"}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
        >
          View Contribution Hub
        </button>
        <button
          onClick={() => window.location.href = "/community"}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors font-medium"
        >
          Go to Community Page
        </button>
      </div>
    </div>
  );
};

export default AccessLinks;

