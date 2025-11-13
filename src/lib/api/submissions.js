import axiosInstance from '../axios';

export const submissionsApi = {
  // Submit CoP application
  submitApplication: async (formData) => {
    const response = await axiosInstance.post('/api/submissions', formData);
    return response.data;
  },
};

