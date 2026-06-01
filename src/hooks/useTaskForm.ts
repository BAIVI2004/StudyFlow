import { useState } from "react";
import { Task, Priority } from "../types/task";

interface FormState {
  title: string;
  description: string;
  subject: string;
  priority: Priority;
  dueDate: string;
}

interface FormErrors {
  title?: string;
  subject?: string;
  dueDate?: string;
}

export function useTaskForm() {
  const [form, setForm] = useState<FormState>({
    title: "",
    description: "",
    subject: "",
    priority: "media",
    dueDate: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

function formatDate(value: string, prev: string): string {
  const numbers = value.replace(/\D/g, "");
  if (value.length < prev.length) return value;
  if (numbers.length <= 2) return numbers;
  if (numbers.length <= 4) return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
  return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(4, 8)}`;
}

function handleChange(field: keyof FormState, value: string) {
  if (field === "dueDate") {
    const formatted = formatDate(value, form.dueDate);
    setForm((prev) => ({ ...prev, dueDate: formatted }));
  } else {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  if (errors[field as keyof FormErrors]) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }
}

function validateDate(date: string): boolean {
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;
  if (!regex.test(date)) return false;
  const [day, month, year] = date.split("/").map(Number);
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  if (year < 2024) return false;
  return true;
}

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.title.trim()) newErrors.title = "El título es obligatorio.";
    if (!form.subject.trim()) newErrors.subject = "La materia es obligatoria.";
    if (!form.dueDate.trim()) {
      newErrors.dueDate = "La fecha es obligatoria.";
    } else if (!validateDate(form.dueDate)) {
      newErrors.dueDate = "Formato incorrecto. Usá DD/MM/AAAA.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(onSave: (task: Task) => Promise<void>) {
    if (!validate()) return;
    setLoading(true);
    const newTask: Task = {
      id: Date.now().toString(),
      title: form.title.trim(),
      description: form.description.trim(),
      subject: form.subject.trim(),
      priority: form.priority,
      status: "pendiente",
      dueDate: form.dueDate.trim(),
    };
    await onSave(newTask);
    setLoading(false);
    setSuccess(true);
    setForm({ title: "", description: "", subject: "", priority: "media", dueDate: "" });
    setTimeout(() => setSuccess(false), 3000);
  }

  function resetForm() {
    setForm({ title: "", description: "", subject: "", priority: "media", dueDate: "" });
    setErrors({});
    setSuccess(false);
  }

  return {
    form,
    errors,
    loading,
    success,
    handleChange,
    handleSubmit,
    resetForm,
  };
}