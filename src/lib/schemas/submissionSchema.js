import { z } from 'zod';

export const submissionSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(255, 'Full name must be less than 255 characters'),
  
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[\d\s\-\+\(\)]+$/, 'Please enter a valid phone number'),
  
  organization: z
    .string()
    .min(1, 'Organization/Institution is required')
    .max(255, 'Organization name must be less than 255 characters'),
  
  position: z
    .string()
    .min(1, 'Position/Title is required')
    .max(255, 'Position must be less than 255 characters'),
  
  membershipCategory: z
    .enum(['academic', 'government', 'implementing', 'individual', 'enduser'], {
      errorMap: () => ({ message: 'Please select a membership category' }),
    }),
  
  areasOfInterest: z
    .string()
    .min(1, 'Areas of interest is required')
    .min(10, 'Please provide more details about your areas of interest (at least 10 characters)'),
});

// TypeScript type (for TypeScript projects):
// export type SubmissionFormData = z.infer<typeof submissionSchema>;

