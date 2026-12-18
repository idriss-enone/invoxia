import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {useAuth} from "@/hooks/useAuth";
import { validateEmail, validatePassword } from "@/lib/validators";

const DEMO = { email: "demo@invoxia.cm", password: "Demo1234!" };

function validate({ email, password }) {
  const errors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
}

export function useLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Redirige vers la page demandée initialement ou vers le dashboard
  const from = location.state?.from;
  const redirectTo = from ? from.pathname + from.search : "/dashboard";

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function fillDemoAccount() {
    setForm((prev) => ({ ...prev, ...DEMO }));
    setErrors({});
    setSubmitError("");
  }

  

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setSubmitError("");

    const newErrors = validate(form);
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await login({
        email: form.email.trim(),
        password: form.password,
        remember: form.remember,
      });
      
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(err?.message || "E-mail ou mot de passe incorrect.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    errors,
    submitError,
    isSubmitting,
    handleChange,
    handleSubmit,
    fillDemoAccount
  };
}
