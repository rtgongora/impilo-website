import { useState } from "react";
import { CheckCircle, AlertCircle, FileText, Scroll } from "lucide-react";
import { copRules } from "../../data/copRules";

const RulesAcceptance = ({ userData, onAccept }) => {
  const [accepted, setAccepted] = useState(false);
  const [showFullRules, setShowFullRules] = useState(false);

  const handleAccept = () => {
    if (accepted) {
      onAccept();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Step 2: Rules & Code of Conduct</h2>
        <p className="text-gray-600">
          Please read and accept the Community of Practice Rules and Code of Conduct to continue
        </p>
      </div>

      {/* Rules Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
        <div className="flex items-start">
          <FileText className="h-6 w-6 text-blue-600 mr-3 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">
              {copRules.title}
            </h3>
            <p className="text-sm text-blue-800 mb-4">
              Last Updated: {new Date(copRules.lastUpdated).toLocaleDateString()}
            </p>
            <p className="text-sm text-blue-700 mb-4">
              The Community of Practice is committed to fostering a respectful, inclusive, and
              collaborative environment. All members must agree to abide by these rules to ensure
              productive and positive interactions.
            </p>
          </div>
        </div>
      </div>

      {/* Rules Sections (Collapsible) */}
      <div className="mb-6">
        <button
          onClick={() => setShowFullRules(!showFullRules)}
          className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center">
            <Scroll className="h-5 w-5 text-gray-600 mr-2" />
            <span className="font-medium text-gray-900">
              {showFullRules ? "Hide" : "Show"} Full Rules & Code of Conduct
            </span>
          </div>
          <span className="text-gray-600">
            {showFullRules ? "▲" : "▼"}
          </span>
        </button>

        {showFullRules && (
          <div className="mt-4 space-y-4 max-h-96 overflow-y-auto p-4 bg-gray-50 rounded-lg border border-gray-200">
            {copRules.sections.map((section, index) => (
              <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-b-0">
                <h4 className="font-semibold text-gray-900 mb-2">{section.title}</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Acceptance Checkbox */}
      <div className="mb-6">
        <label className="flex items-start cursor-pointer">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1 h-5 w-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
          />
          <div className="ml-3">
            <span className="text-gray-900 font-medium">
              I have read and agree to abide by the Community of Practice Rules and Code of Conduct
            </span>
            <p className="text-sm text-gray-600 mt-1">
              You must accept the rules to continue with the onboarding process
            </p>
          </div>
        </label>
      </div>

      {/* Warning if not accepted */}
      {!accepted && (
        <div className="mb-6 flex items-start p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" />
          <p className="text-sm text-yellow-800">
            Please read and accept the Rules and Code of Conduct to proceed
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between pt-4 border-t border-gray-200">
        <button
          onClick={() => window.history.back()}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
        >
          Back
        </button>
        <button
          onClick={handleAccept}
          disabled={!accepted}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            accepted
              ? "bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          <div className="flex items-center">
            {accepted && <CheckCircle className="h-5 w-5 mr-2" />}
            Accept & Continue to Onboarding
          </div>
        </button>
      </div>
    </div>
  );
};

export default RulesAcceptance;

