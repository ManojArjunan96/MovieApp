import { useState, useMemo } from "react";
import { validateEmail, validatePassword } from "@/utils/validation";

export const useLoginForm = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const updateField = (key: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const newErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(e => e);
  };

  const isValid = useMemo(() => {
    return (
      !validateEmail(form.email) &&
      !validatePassword(form.password)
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