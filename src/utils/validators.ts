export const validatePhone = (
  phone: string,
  messages: {
    required: string;
    min: string;
    max: string;
  }
): string | null => {
  if (!phone) return messages.required;
  if (phone.length < 6) return messages.min;
  if (phone.length > 10) return messages.max;

  return null;
};