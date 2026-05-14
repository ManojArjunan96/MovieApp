import { useState, useMemo } from "react";
import {
  validateEmail, validatePassword, validateConfirmPassword,
} from "@/utils";

export const useSignupForm = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const updateField = (key: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const newErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(
        form.password,
        form.confirmPassword
      ),
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(e => e);
  };

  const isValid = useMemo(() => {
    return (
      !validateEmail(form.email) &&
      !validatePassword(form.password) &&
      !validateConfirmPassword(form.password, form.confirmPassword)
    );
  }, [form]);

  return {
    form,
    errors,
    updateField,
    validate,
    isValid,
  };
};