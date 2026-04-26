import * as yup from 'yup';

// Common validation schemas that can be reused across apps
export const emailValidation = yup
  .string()
  .email('Please enter a valid email address')
  .required('Email is required');

export const passwordValidation = yup
  .string()
  .min(8, 'Password must be at least 8 characters')
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/[0-9]/, 'Password must contain at least one number')
  .required('Password is required');

export const phoneValidation = yup
  .string()
  .matches(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number')
  .required('Phone number is required');

export const requiredString = (fieldName: string) =>
  yup.string().required(`${fieldName} is required`);

export const optionalString = yup.string().optional();

export const requiredNumber = (fieldName: string) =>
  yup.number().required(`${fieldName} is required`);

export const optionalNumber = yup.number().optional();
