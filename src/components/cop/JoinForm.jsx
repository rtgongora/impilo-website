import { useState } from "react";
import { Building, Landmark, Users2, UserCircle, UserCheck, Loader2, CheckCircle } from "lucide-react";

const JoinForm = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    role: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [emailVerified, setEmailVerified] = useState(false);

  const roles = [
    { value: "developer", label: "Developer", icon: <UserCircle className="h-5 w-5" /> },
    { value: "healthcare-provider", label: "Healthcare Provider", icon: <UserCheck className="h-5 w-5" /> },
    { value: "administrator", label: "Administrator", icon: <Building className="h-5 w-5" /> },
    { value: "researcher", label: "Researcher", icon: <Landmark className="h-5 w-5" /> },
    { value: "other", label: "Other", icon: <Users2 className="h-5 w-5" /> },
  ];

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleEmailVerification = async () => {
    if (!validateEmail(formData.email)) {
      setErrors((prev) => ({ ...prev, email: "Please enter a valid email address" }));
      return;
    }

    setIsSubmitting(true);
    // Simulate email verification - in production, this would send a verification email
    setTimeout(() => {
      setEmailVerified(true);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.organization.trim()) {
      newErrors.organization = "Organization is required";
    }
    if (!formData.role) {
      newErrors.role = "Please select a role";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (!emailVerified) {
      setErrors((prev) => ({ ...prev, email: "Please verify your email first" }));
      return;
    }

    setIsSubmitting(true);

    // Simulate API call - in production, this would submit to backend
    setTimeout(() => {
      setIsSubmitting(false);
      onComplete(formData);
    }, 1000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Step 1: Sign Up</h2>
        <p className="text-gray-600">
          Create your account to join the Impilo Community of Practice
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.fullName ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your full name"
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Email with Verification */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={emailVerified}
              className={`flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.email ? "border-red-500" : "border-gray-300"
              } ${emailVerified ? "bg-green-50" : ""}`}
              placeholder="Enter your email"
            />
            {!emailVerified && (
              <button
                type="button"
                onClick={handleEmailVerification}
                disabled={isSubmitting || !formData.email}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  "Verify"
                )}
              </button>
            )}
            {emailVerified && (
              <div className="flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-lg">
                <CheckCircle className="h-5 w-5 mr-2" />
                Verified
              </div>
            )}
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
          {!emailVerified && formData.email && (
            <p className="mt-1 text-sm text-gray-500">
              Please verify your email address to continue
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.phone ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your phone number"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Organization */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Organization <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="organization"
            value={formData.organization}
            onChange={handleInputChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.organization ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your organization name"
          />
          {errors.organization && (
            <p className="mt-1 text-sm text-red-600">{errors.organization}</p>
          )}
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Role <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {roles.map((roleOption) => (
              <label
                key={roleOption.value}
                className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                  formData.role === roleOption.value
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 hover:border-green-200"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={roleOption.value}
                  checked={formData.role === roleOption.value}
                  onChange={handleInputChange}
                  className="hidden"
                />
                <div className="flex items-center space-x-3">
                  <div
                    className={`p-2 rounded-full ${
                      formData.role === roleOption.value
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {roleOption.icon}
                  </div>
                  <span className="font-medium text-gray-900">
                    {roleOption.label}
                  </span>
                </div>
              </label>
            ))}
          </div>
          {errors.role && (
            <p className="mt-1 text-sm text-red-600">{errors.role}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isSubmitting || !emailVerified}
            className={`px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors font-medium ${
              isSubmitting || !emailVerified
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin inline mr-2" />
                Submitting...
              </>
            ) : (
              "Continue to Rules"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JoinForm;

