import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building, Landmark, Users2, UserCircle, UserCheck, Loader2 } from "lucide-react";
import { submissionSchema } from "../../lib/schemas/submissionSchema";
import { useSubmitApplication } from "../../hooks/useSubmitApplication";
import useSubmissionStore from "../../store/submissionStore";

const JoinForm = () => {
  const { showThankYou, setShowThankYou } = useSubmissionStore();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      organization: "",
      position: "",
      membershipCategory: "",
      areasOfInterest: "",
    },
  });

  const mutation = useSubmitApplication();
  const selectedCategory = watch("membershipCategory");

  const membershipCategories = [
    { value: "academic", label: "Academic Institutions", icon: <Building className="h-5 w-5" /> },
    { value: "government", label: "Government Ministries and Parastatals", icon: <Landmark className="h-5 w-5" /> },
    { value: "implementing", label: "Implementing Partners", icon: <Users2 className="h-5 w-5" /> },
    { value: "individual", label: "Individual Contributors", icon: <UserCircle className="h-5 w-5" /> },
    { value: "enduser", label: "End Users", icon: <UserCheck className="h-5 w-5" /> },
  ];

  const onSubmit = async (data) => {
    try {
      await mutation.mutateAsync(data);
      
      // Reset form on success
      reset();
      
      // Show thank you screen after a brief delay
      setTimeout(() => {
        setShowThankYou(true);
      }, 2000);
    } catch (error) {
      // Error is handled by React Query and displayed via mutation.error
      console.error("Submission error:", error);
    }
  };

  // Show thank you screen
  if (showThankYou) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 text-center">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Application Submitted Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for applying to join the Impilo Community of Practice.
            We will review your application and get back to you soon.
          </p>
          <button
            onClick={() => {
              setShowThankYou(false);
              reset();
            }}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  // Determine status message
  const statusMessage = mutation.isSuccess
    ? {
        type: "success",
        message: "Thank you for your application! Your submission has been received successfully. We will review your application and get back to you soon.",
      }
    : mutation.isError
    ? {
        type: "error",
        message: mutation.error?.message || "There was an error submitting your application. Please check your connection and try again.",
      }
    : null;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Join Impilo Community of Practice</h2>
        <p className="text-gray-600">
          Complete the form below to join our community of healthcare innovators
        </p>
      </div>

      {statusMessage && (
        <div
          className={`mb-6 p-4 rounded-lg border-2 ${
            statusMessage.type === "success"
              ? "bg-green-50 text-green-800 border-green-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          <div className="flex items-start">
            {statusMessage.type === "success" ? (
              <svg
                className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            <p className="font-medium">{statusMessage.message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("fullName")}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.fullName ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your full name"
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            {...register("email")}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            {...register("phone")}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.phone ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your phone number"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        {/* Organization/Institution */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Organization/Institution <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("organization")}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.organization ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your organization or institution name"
          />
          {errors.organization && (
            <p className="mt-1 text-sm text-red-600">{errors.organization.message}</p>
          )}
        </div>

        {/* Position/Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Position/Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("position")}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.position ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your position or title"
          />
          {errors.position && (
            <p className="mt-1 text-sm text-red-600">{errors.position.message}</p>
          )}
        </div>

        {/* Membership Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Membership Category <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {membershipCategories.map((category) => {
              const isSelected = selectedCategory === category.value;
              return (
                <label
                  key={category.value}
                  className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                    errors.membershipCategory
                      ? "border-red-500"
                      : isSelected
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-green-200"
                  }`}
                >
                  <input
                    type="radio"
                    value={category.value}
                    {...register("membershipCategory")}
                    className="hidden"
                  />
                  <div className="flex items-center space-x-3 w-full">
                    <div
                      className={`p-2 rounded-full ${
                        isSelected
                          ? "bg-green-500 text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {category.icon}
                    </div>
                    <span className="font-medium text-gray-900">{category.label}</span>
                  </div>
                </label>
              );
            })}
          </div>
          {errors.membershipCategory && (
            <p className="mt-1 text-sm text-red-600">{errors.membershipCategory.message}</p>
          )}
        </div>

        {/* Areas of Interest */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Areas of Interest <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register("areasOfInterest")}
            rows={4}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none ${
              errors.areasOfInterest ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Specify your areas of interest (e.g., system development, training, implementation support)"
          />
          <p className="mt-1 text-sm text-gray-500">
            Specify your areas of interest (e.g., system development, training, implementation support)
          </p>
          {errors.areasOfInterest && (
            <p className="mt-1 text-sm text-red-600">{errors.areasOfInterest.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isSubmitting || mutation.isPending}
            className={`px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all font-medium flex items-center justify-center min-w-[160px] ${
              isSubmitting || mutation.isPending
                ? "opacity-75 cursor-not-allowed"
                : ""
            }`}
          >
            {isSubmitting || mutation.isPending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                <span>Submitting...</span>
              </>
            ) : (
              "Submit Application"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JoinForm;
