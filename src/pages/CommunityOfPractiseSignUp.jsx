import { useState } from 'react';
import { Building, Landmark, Users2, UserCircle, UserCheck, Loader2 } from 'lucide-react';

const SignupForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    position: '',
    membershipCategory: '',
    areasOfInterest: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [showThankYou, setShowThankYou] = useState(false);

  const membershipCategories = [
    {
      icon: <Building className="h-5 w-5" />,
      value: 'academic',
      label: 'Academic Institutions',
      description: 'Universities, research institutes, and training centers'
    },
    {
      icon: <Landmark className="h-5 w-5" />,
      value: 'government',
      label: 'Government Ministries and Parastatals',
      description: 'Public sector entities supporting digital health'
    },
    {
      icon: <Users2 className="h-5 w-5" />,
      value: 'implementing',
      label: 'Implementing Partners',
      description: 'Organizations contributing to Impilo solutions'
    },
    {
      icon: <UserCircle className="h-5 w-5" />,
      value: 'individual',
      label: 'Individual Contributors',
      description: 'Experts in technology, healthcare, or related fields'
    },
    {
      icon: <UserCheck className="h-5 w-5" />,
      value: 'enduser',
      label: 'End Users',
      description: 'Healthcare providers, administrators, and policymakers'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });
    try {
      // Google Forms endpoint and entry IDs
      const formUrl = 'https://docs.google.com/forms/u/0/d/e/1FAIpQLScX1Amv_4i-2oGdUBGL_HmxSJQAbh7J5O5UXNqwu5u5eXuL-w/formResponse';
    
      const formPayload = new URLSearchParams();
      formPayload.append('entry.777870439', formData.fullName); // Replace '123456' with actual entry ID for Full Name
      formPayload.append('entry.382213740', formData.phone);    // Replace '789012' with actual entry ID for Email
      formPayload.append('entry.2032839015', formData.organization); // Replace with actual entry ID
      formPayload.append('entry.2039461721', formData.position);     // Replace with actual entry ID
      formPayload.append('entry.1563464574', formData.membershipCategory); // Replace with actual entry ID
      formPayload.append('entry.1266720147', formData.areasOfInterest);    // Replace with actual entry ID
      formPayload.append('emailAddress', formData.email); // Email Address (Updated from provided data)

      const response = await fetch(formUrl, {
        method: 'POST',
        body: formPayload,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
  
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
  
      // Show success and reset form
      setShowThankYou(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        organization: '',
        position: '',
        membershipCategory: '',
        areasOfInterest: '',
      });
  
      setSubmitStatus({
        type: 'success',
        message: 'Thank you for your application! Your submission has been received.',
      });
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'There was an error submitting your application. Please try again.',
      });
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  

  if (showThankYou) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg text-center">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Application Submitted Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for applying to join the Impilo Community of Practice.
            We will review your application and get back to you soon.
          </p>
          <button
            onClick={() => setShowThankYou(false)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Join Impilo Community of Practice</h2>
        <p className="text-gray-600">Complete the form below to join our community of healthcare innovators</p>
      </div>

      {submitStatus.message && (
        <div className={`mb-6 p-4 rounded-lg ${
          submitStatus.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
        }`}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Hidden field to prevent spam */}
        <input type="text" name="_honey" style={{ display: 'none' }} />
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Organization/Institution</label>
              <input
                type="text"
                name="organization"
                value={formData.organization}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Enter your organization"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Position/Title</label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Enter your position"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Membership Category</h3>
          <div className="grid gap-4">
            {membershipCategories.map((category) => (
              <label
                key={category.value}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all
                  ${formData.membershipCategory === category.value 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-green-200 hover:bg-gray-50'}`}
              >
                <input
                  type="radio"
                  name="membershipCategory"
                  value={category.value}
                  checked={formData.membershipCategory === category.value}
                  onChange={handleInputChange}
                  className="hidden"
                  required
                />
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${formData.membershipCategory === category.value ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {category.icon}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{category.label}</div>
                    <div className="text-sm text-gray-500">{category.description}</div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Areas of Interest
          </label>
          <textarea
            name="areasOfInterest"
            value={formData.areasOfInterest}
            onChange={handleInputChange}
            required
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Specify your areas of interest (e.g., data governance, system development, training, implementation support)"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors ${
              isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Application'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;