import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ExternalLink, Calendar, Users, FileText, HelpCircle, GitBranch, ArrowRightCircle } from "lucide-react";
import { statusConfig } from "../data/apps";

const AppCard = ({ app, onFilter }) => {
  const status = statusConfig[app.deploymentStatus] || statusConfig.pilot;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      year: "numeric", 
      month: "short", 
      day: "numeric" 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
    >
      {/* Header with Status Badge */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 border-b border-gray-200">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-bold text-gray-900">{app.title}</h3>
          <button
            onClick={() => onFilter && onFilter(app.deploymentStatus)}
            className={`px-3 py-1 rounded-full text-sm font-semibold border-2 transition-all hover:scale-105 ${status.color}`}
          >
            <span className="mr-1">{status.icon}</span>
            {status.label}
          </button>
        </div>
        <p className="text-gray-700 text-sm leading-relaxed">{app.purpose}</p>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Key Features */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-green-600" />
            Key Features
          </h4>
          <ul className="space-y-2">
            {app.keyFeatures.slice(0, 4).map((feature, idx) => (
              <li key={idx} className="flex items-start text-sm text-gray-600">
                <span className="text-green-600 mr-2">•</span>
                <span>{feature}</span>
              </li>
            ))}
            {app.keyFeatures.length > 4 && (
              <li className="text-sm text-gray-500 italic">
                +{app.keyFeatures.length - 4} more features
              </li>
            )}
          </ul>
        </div>

        {/* Target Users */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <Users className="h-5 w-5 mr-2 text-yellow-600" />
            Target Users
          </h4>
          <div className="flex flex-wrap gap-2">
            {app.targetUsers.map((user, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-yellow-50 text-yellow-800 rounded-full text-xs font-medium"
              >
                {user}
              </span>
            ))}
          </div>
        </div>

        {/* Last Updated */}
        <div className="mb-6 flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2 text-gray-400" />
          <span>Last Updated: {formatDate(app.lastUpdated)}</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 mb-6">
          {app.links.docs && (
            <a
              href={app.links.docs}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              <FileText className="h-4 w-4 mr-2" />
              Documentation
            </a>
          )}
          {app.links.support && (
            <a
              href={app.links.support}
              className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              <HelpCircle className="h-4 w-4 mr-2" />
              Support
            </a>
          )}
          {app.links.releaseNotes && (
            <a
              href={app.links.releaseNotes}
              className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              <GitBranch className="h-4 w-4 mr-2" />
              Release Notes
            </a>
          )}
        </div>

        <Link
          to={`/ecosystem/${app.slug || app.id}`}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-700 to-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-green-900/20 transition-all hover:from-green-800 hover:to-emerald-700 hover:shadow-xl"
        >
          View full app profile
          <ArrowRightCircle className="h-4 w-4" />
        </Link>

        {/* What's New / Updates Mini-Feed */}
        {app.updates && app.updates.length > 0 && (
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <ExternalLink className="h-5 w-5 mr-2 text-blue-600" />
              What's New
            </h4>
            <div className="space-y-4">
              {app.updates.slice(0, 3).map((update, idx) => (
                <div key={idx} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-gray-900 text-sm">{update.title}</h5>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                      {formatDate(update.date)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{update.summary}</p>
                  {update.link && (
                    <a
                      href={update.link}
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center"
                    >
                      Read more <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  )}
                </div>
              ))}
              {app.updates.length > 3 && (
                <p className="text-xs text-gray-500 text-center">
                  +{app.updates.length - 3} more updates
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AppCard;

