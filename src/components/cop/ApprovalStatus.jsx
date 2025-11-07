import { useState, useEffect } from "react";
import { CheckCircle, Clock, UserCheck, AlertCircle, Loader2, Shield } from "lucide-react";
import { roleLadder } from "../../data/copRules";

const ApprovalStatus = ({ userData, onComplete }) => {
  const [approvalStatus, setApprovalStatus] = useState("pending"); // pending, approved, rejected
  const [assignedRole, setAssignedRole] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(true);

  // Simulate checking approval status
  useEffect(() => {
    const checkApproval = async () => {
      setCheckingStatus(true);
      // In production, this would check with approval queue API
      setTimeout(() => {
        // For demo: randomly set status - in production this comes from API
        const statuses = ["pending", "approved"];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        setApprovalStatus(randomStatus);
        
        if (randomStatus === "approved") {
          // Assign role based on evaluation (Viewer, Contributor, or Maintainer)
          const roles = Object.keys(roleLadder);
          const randomRole = roles[Math.floor(Math.random() * roles.length)];
          setAssignedRole(randomRole);
        }
        
        setCheckingStatus(false);
      }, 1500);
    };

    checkApproval();
  }, []);

  const handleCheckStatus = () => {
    setCheckingStatus(true);
    setTimeout(() => {
      setApprovalStatus("approved");
      setAssignedRole("viewer"); // Default role
      setCheckingStatus(false);
      onComplete(assignedRole || "viewer");
    }, 1000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Step 4: Role Approval</h2>
        <p className="text-gray-600">
          Your application is being reviewed. Your role will be assigned based on your eligibility and contributions.
        </p>
      </div>

      {/* Status Card */}
      <div className="mb-6">
        {checkingStatus ? (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <Loader2 className="h-8 w-8 text-blue-600 mx-auto mb-3 animate-spin" />
            <p className="text-blue-800 font-medium">Checking approval status...</p>
          </div>
        ) : approvalStatus === "pending" ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <div className="flex items-start">
              <Clock className="h-6 w-6 text-yellow-600 mr-3 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-yellow-900 mb-2">
                  Approval Pending
                </h3>
                <p className="text-sm text-yellow-800 mb-4">
                  Your application has been submitted and is awaiting admin review. You will receive
                  an email notification once your application has been reviewed.
                </p>
                <div className="bg-white rounded p-3 mb-4">
                  <p className="text-xs text-gray-600 mb-2">Role Evaluation Process:</p>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Admin reviews your application</li>
                    <li>• Role assigned based on eligibility (Viewer → Contributor → Maintainer)</li>
                    <li>• Access permissions granted accordingly</li>
                  </ul>
                </div>
                <button
                  onClick={handleCheckStatus}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Check Status
                </button>
              </div>
            </div>
          </div>
        ) : approvalStatus === "approved" ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-green-900 mb-2">
                  Approval Granted!
                </h3>
                <p className="text-sm text-green-800 mb-4">
                  Congratulations! Your application has been approved. Your role has been assigned.
                </p>
                {assignedRole && (
                  <div className="bg-white rounded-lg p-4 mb-4 border border-green-200">
                    <div className="flex items-center mb-2">
                      <Shield className="h-5 w-5 text-green-600 mr-2" />
                      <span className="font-semibold text-gray-900">Assigned Role:</span>
                    </div>
                    <div className="ml-7">
                      <h4 className="text-lg font-bold text-green-700 mb-1">
                        {roleLadder[assignedRole].label}
                      </h4>
                      <p className="text-sm text-gray-700 mb-2">
                        {roleLadder[assignedRole].description}
                      </p>
                      <div className="text-xs text-gray-600">
                        <p className="font-medium mb-1">Requirements met:</p>
                        <ul className="space-y-1">
                          {roleLadder[assignedRole].requirements.map((req, idx) => (
                            <li key={idx} className="flex items-center">
                              <CheckCircle className="h-3 w-3 text-green-600 mr-1" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-start">
              <AlertCircle className="h-6 w-6 text-red-600 mr-3 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-2">
                  Application Rejected
                </h3>
                <p className="text-sm text-red-800 mb-4">
                  Unfortunately, your application was not approved at this time. Please contact the
                  community administrators for more information.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Role Ladder Information */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Role Ladder</h4>
        <div className="space-y-3">
          {Object.entries(roleLadder).map(([key, role]) => (
            <div key={key} className="bg-white rounded p-3 border border-gray-200">
              <div className="flex items-center justify-between mb-1">
                <h5 className="font-medium text-gray-900">{role.label}</h5>
                {assignedRole === key && (
                  <UserCheck className="h-5 w-5 text-green-600" />
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2">{role.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between pt-4 border-t border-gray-200">
        <button
          onClick={() => window.history.back()}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
        >
          Back
        </button>
        {approvalStatus === "approved" ? (
          <button
            onClick={() => onComplete(assignedRole)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Continue to Access Links
          </button>
        ) : (
          <button
            disabled
            className="px-6 py-3 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed font-medium"
          >
            Awaiting Approval
          </button>
        )}
      </div>
    </div>
  );
};

export default ApprovalStatus;

