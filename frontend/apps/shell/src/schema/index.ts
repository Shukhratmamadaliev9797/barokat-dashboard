import * as yup from 'yup';
import { emailValidation } from '@frontend-nx2/shared';

// Login Schema
export const loginSchema = yup.object().shape({
  username: yup
    .string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .required('Password is required'),
});

export const loginDefaultValues = {
  username: '',
  password: '',
};

export type LoginFormData = yup.InferType<typeof loginSchema>;

// Contact Form Schema
export const contactSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: emailValidation,
  message: yup
    .string()
    .min(10, 'Message must be at least 10 characters')
    .required('Message is required'),
});

export const contactDefaultValues = {
  name: '',
  email: '',
  message: '',
};

export type ContactFormData = yup.InferType<typeof contactSchema>;
