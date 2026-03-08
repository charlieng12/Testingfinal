export const isEmail = (value = '') =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).toLowerCase());

export const hasMinLength = (value = '', min = 0) =>
  String(value).length >= min;

export const hasUppercase = (value = '') => /[A-Z]/.test(value);
export const hasLowercase = (value = '') => /[a-z]/.test(value);
export const hasNumber = (value = '') => /[0-9]/.test(value);
export const hasSpecialChar = (value = '') => /[!@#$%^&*(),.?":{}|<>]/.test(value);

export const isStrongPassword = (value = '') => {
  if (!hasMinLength(value, 8)) return false;
  if (!hasUppercase(value)) return false;
  if (!hasLowercase(value)) return false;
  if (!hasNumber(value)) return false;
  return true;
};

export const isPositiveNumber = (value) =>
  typeof value === 'number' && !Number.isNaN(value) && value > 0;

export default {
  isEmail,
  hasMinLength,
  hasUppercase,
  hasLowercase,
  hasNumber,
  hasSpecialChar,
  isStrongPassword,
  isPositiveNumber,
}; 