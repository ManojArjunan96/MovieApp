export const validateEmail = (email: string) => {
  if (!email) return "Email is required";
  if (!/\S+@\S+\.\S+/.test(email)) return "Invalid email";
  return "";
};

export const validatePassword = (password: string) => {
  if (!password) return "Password is required";
  if (password.length < 6) return "Minimum 6 characters";
  return "";
};

export const validateConfirmPassword = (
  password: string,
  confirmPassword: string
) => {
  if (!confirmPassword) return "Confirm your password";
  if (password !== confirmPassword) return "Passwords do not match";
  return "";
};

export const validateEmptyTextInput = (
  value: string,
  fieldName?: string
): string => {
  if (!value || !value.trim()) {
    return `${fieldName} is required`;
  }
  return "";
};
