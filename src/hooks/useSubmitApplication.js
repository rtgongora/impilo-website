import { useMutation } from '@tanstack/react-query';
import { submissionsApi } from '../lib/api/submissions';

export const useSubmitApplication = () => {
  return useMutation({
    mutationFn: (formData) => submissionsApi.submitApplication(formData),
  });
};

