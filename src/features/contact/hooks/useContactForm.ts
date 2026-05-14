import { supabase } from "@/lib/supabase";
import type { Database } from "@/types/database";
import { useState } from "react";

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

type ContactInsert = Database["public"]["Tables"]["contacts"]["Insert"];

const EMPTY_FORM: ContactFormData = {
  name: "",
  email: "",
  company: "",
  budget: "",
  message: "",
};

export const useContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = (): string | null => {
    if (!formData.name.trim()) return "Name is required.";
    if (!formData.email.trim()) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return "Please enter a valid email address.";
    if (!formData.message.trim()) return "Message is required.";
    if (formData.message.trim().length < 20)
      return "Message must be at least 20 characters.";
    return null;
  };

  const submit = async () => {
    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setStatus("submitting");
    setErrorMessage(null);

    const payload: ContactInsert = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      company: formData.company.trim() || null,
      budget: formData.budget || null,
      message: formData.message.trim(),
    };

    const { error } = await supabase.from("contacts").insert(payload);

    if (error) {
      setStatus("error");
      setErrorMessage("Couldn't send your message. Please try again.");
      return;
    }

    setStatus("success");
    setFormData(EMPTY_FORM);
  };

  const reset = () => {
    setStatus("idle");
    setErrorMessage(null);
    setFormData(EMPTY_FORM);
  };

  return { formData, status, errorMessage, updateField, submit, reset };
};
