import { useState, useEffect } from "react";
import { CheckCircle, Clock, BookOpen, Loader2, ExternalLink, Award } from "lucide-react";

const OnboardingStatus = ({ userData, onComplete }) => {
  const [onboardingStatus, setOnboardingStatus] = useState("enrolled"); // enrolled, in-progress, completed
  const [progress, setProgress] = useState(0);
  const [checkingStatus, setCheckingStatus] = useState(true);

  // Simulate checking Fundo completion status
  useEffect(() => {
    // In production, this would check with Impilo Fundo LMS API via webhook
    const checkStatus = async () => {
      setCheckingStatus(true);
      // Simulate API call
      setTimeout(() => {
        // For demo: randomly set status - in production this comes from API
        const statuses = ["enrolled", "in-progress", "completed"];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        setOnboardingStatus(randomStatus);
        
        if (randomStatus === "in-progress") {
          setProgress(Math.floor(Math.random() * 100));
        } else if (randomStatus === "completed") {
          setProgress(100);
        }
        
        setCheckingStatus(false);
      }, 1500);
    };

    checkStatus();
  }, []);

  const handleEnroll = () => {
    // In production, this would redirect to Impilo Fundo or trigger enrollment API
    window.open("https://fundo.impilo.mohcc.gov.zw/course/impilo-cop-onboarding", "_blank");
    setOnboardingStatus("enrolled");
  };

  const handleCheckCompletion = () => {
    // In production, this would check with Fundo webhook
    setCheckingStatus(true);
    setTimeout(() => {
      setOnboardingStatus("completed");
      setProgress(100);
      setCheckingStatus(false);
      onComplete();
    }, 1000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Step 3: Impilo Fundo Onboarding</h2>
        <p className="text-gray-600">
          Complete the required onboarding course on Impilo Fundo to proceed
        </p>
      </div>

      {/* Status Card */}
      <div className="mb-6">
        {checkingStatus ? (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <Loader2 className="h-8 w-8 text-blue-600 mx-auto mb-3 animate-spin" />
            <p className="text-blue-800 font-medium">Checking onboarding status...</p>
          </div>
        ) : onboardingStatus === "enrolled" ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <div className="flex items-start">
              <BookOpen className="h-6 w-6 text-yellow-600 mr-3 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-yellow-900 mb-2">
                  Enrolled in Impilo CoP Onboarding Course
                </h3>
                <p className="text-sm text-yellow-800 mb-4">
                  You have been automatically enrolled in the "Impilo CoP Onboarding" course on
                  Impilo Fundo. Please complete the course to continue.
                </p>
                <a
                  href="https://fundo.impilo.mohcc.gov.zw/course/impilo-cop-onboarding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Open Course <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>
          </div>
        ) : onboardingStatus === "in-progress" ? (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start">
              <Clock className="h-6 w-6 text-blue-600 mr-3 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900 mb-2">
                  Course in Progress
                </h3>
                <p className="text-sm text-blue-800 mb-4">
                  You're making progress on the onboarding course. Complete all modules to proceed.
                </p>
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-blue-800 mb-2">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <a
                    href="https://fundo.impilo.mohcc.gov.zw/course/impilo-cop-onboarding"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Continue Course <ExternalLink className="h-4 w-4 ml-2" />
                  </a>
                  <button
                    onClick={handleCheckCompletion}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    Check Completion
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-green-900 mb-2">
                  Onboarding Completed!
                </h3>
                <p className="text-sm text-green-800 mb-4">
                  Congratulations! You have successfully completed the Impilo CoP Onboarding course.
                  You can now proceed to the approval step.
                </p>
                <div className="flex items-center text-green-700">
                  <Award className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Badge Earned: CoP Onboarding</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Course Information */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-gray-900 mb-2">Course Information</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Course: Impilo CoP Onboarding</li>
          <li>• Platform: Impilo Fundo LMS</li>
          <li>• Duration: Approximately 2-3 hours</li>
          <li>• Required: Complete all modules to proceed</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between pt-4 border-t border-gray-200">
        <button
          onClick={() => window.history.back()}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
        >
          Back
        </button>
        {onboardingStatus === "completed" ? (
          <button
            onClick={onComplete}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Continue to Approval
          </button>
        ) : (
          <button
            disabled
            className="px-6 py-3 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed font-medium"
          >
            Complete Course to Continue
          </button>
        )}
      </div>
    </div>
  );
};

export default OnboardingStatus;

