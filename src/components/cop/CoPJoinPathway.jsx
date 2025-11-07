import { useState } from "react";
import { motion } from "framer-motion";
import JoinForm from "./JoinForm";
import RulesAcceptance from "./RulesAcceptance";
import OnboardingStatus from "./OnboardingStatus";
import ApprovalStatus from "./ApprovalStatus";
import AccessLinks from "./AccessLinks";
import { CheckCircle } from "lucide-react";

const CoPJoinPathway = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState(null);
  const [rulesAccepted, setRulesAccepted] = useState(false);
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);
  const [approvalCompleted, setApprovalCompleted] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const steps = [
    { number: 1, title: "Sign Up", id: "join" },
    { number: 2, title: "Rules", id: "rules" },
    { number: 3, title: "Onboarding", id: "onboarding" },
    { number: 4, title: "Approval", id: "approval" },
    { number: 5, title: "Access", id: "access" },
  ];

  const handleStepComplete = (stepNumber, data) => {
    switch (stepNumber) {
      case 1:
        setUserData(data);
        setCurrentStep(2);
        // Scroll to rules section
        setTimeout(() => {
          document.getElementById("rules")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
        break;
      case 2:
        setRulesAccepted(true);
        setCurrentStep(3);
        setTimeout(() => {
          document.getElementById("onboarding")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
        break;
      case 3:
        setOnboardingCompleted(true);
        setCurrentStep(4);
        setTimeout(() => {
          document.getElementById("approval")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
        break;
      case 4:
        setApprovalCompleted(true);
        setUserRole(data);
        setCurrentStep(5);
        setTimeout(() => {
          document.getElementById("access")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
        break;
      default:
        break;
    }
  };

  const getStepStatus = (stepNumber) => {
    if (stepNumber < currentStep) return "completed";
    if (stepNumber === currentStep) return "active";
    return "pending";
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Indicator */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 sticky top-20 z-10">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Join Pathway Progress</h2>
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const status = getStepStatus(step.number);
            const isReached = step.number <= currentStep;
            return (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      status === "completed"
                        ? "bg-green-600 border-green-600 text-white shadow-lg scale-110"
                        : status === "active"
                        ? "bg-green-100 border-green-600 text-green-600 shadow-md scale-105 ring-2 ring-green-300 ring-offset-2"
                        : isReached
                        ? "bg-blue-100 border-blue-400 text-blue-600"
                        : "bg-gray-100 border-gray-300 text-gray-400"
                    }`}
                  >
                    {status === "completed" ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <span className={`font-bold text-sm ${status === "active" ? "text-lg" : ""}`}>
                        {step.number}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 text-center font-medium ${
                      status === "active"
                        ? "font-bold text-green-600"
                        : status === "completed"
                        ? "text-green-700"
                        : isReached
                        ? "text-blue-600"
                        : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </span>
                  {status === "active" && (
                    <span className="text-xs mt-1 text-green-600 font-semibold animate-pulse">
                      Current Step
                    </span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                      step.number < currentStep
                        ? "bg-green-600"
                        : step.number === currentStep - 1
                        ? "bg-green-400"
                        : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
        {/* Current Step Info */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-800">
                Step {currentStep} of {steps.length}: {steps[currentStep - 1]?.title}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Steps Content */}
      <div className="space-y-8">
        {/* Step 1: Sign Up */}
        <motion.div
          id="join"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <JoinForm
            onComplete={(data) => handleStepComplete(1, data)}
          />
        </motion.div>

        {/* Step 2: Rules Acceptance */}
        <motion.div
          id="rules"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: currentStep >= 2 ? 1 : 0.5, y: 0 }}
          transition={{ duration: 0.5 }}
          className={currentStep < 2 ? "pointer-events-none" : ""}
        >
          <div className={currentStep < 2 ? "relative" : ""}>
            {currentStep < 2 && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl z-10 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-gray-600 font-medium">Complete Step 1 to continue</p>
                </div>
              </div>
            )}
            <RulesAcceptance
              userData={userData}
              onAccept={() => handleStepComplete(2)}
            />
          </div>
        </motion.div>

        {/* Step 3: Onboarding Status */}
        <motion.div
          id="onboarding"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: currentStep >= 3 ? 1 : 0.5, y: 0 }}
          transition={{ duration: 0.5 }}
          className={currentStep < 3 ? "pointer-events-none" : ""}
        >
          <div className={currentStep < 3 ? "relative" : ""}>
            {currentStep < 3 && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl z-10 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-gray-600 font-medium">Complete Step 2 to continue</p>
                </div>
              </div>
            )}
            <OnboardingStatus
              userData={userData}
              onComplete={() => handleStepComplete(3)}
            />
          </div>
        </motion.div>

        {/* Step 4: Approval Status */}
        <motion.div
          id="approval"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: currentStep >= 4 ? 1 : 0.5, y: 0 }}
          transition={{ duration: 0.5 }}
          className={currentStep < 4 ? "pointer-events-none" : ""}
        >
          <div className={currentStep < 4 ? "relative" : ""}>
            {currentStep < 4 && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl z-10 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-gray-600 font-medium">Complete Step 3 to continue</p>
                </div>
              </div>
            )}
            <ApprovalStatus
              userData={userData}
              onComplete={(role) => handleStepComplete(4, role)}
            />
          </div>
        </motion.div>

        {/* Step 5: Access Links */}
        <motion.div
          id="access"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: currentStep >= 5 ? 1 : 0.5, y: 0 }}
          transition={{ duration: 0.5 }}
          className={currentStep < 5 ? "pointer-events-none" : ""}
        >
          <div className={currentStep < 5 ? "relative" : ""}>
            {currentStep < 5 && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl z-10 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-gray-600 font-medium">Complete Step 4 to continue</p>
                </div>
              </div>
            )}
            <AccessLinks
              userData={userData}
              userRole={userRole}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CoPJoinPathway;

