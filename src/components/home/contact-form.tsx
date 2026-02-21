"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const t = useTranslations("home.contactForm");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState("");

  const isValidEmail = (email: string) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setError(t("errorRequired"));
      return;
    }

    if (!isValidEmail(formData.email)) {
      setError(t("errorEmail"));
      return;
    }

    const mailto = `mailto:robert-kiscinski@wp.pl?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}%0A%0AImi%C4%99: ${encodeURIComponent(formData.name)}%0AEmail: ${encodeURIComponent(formData.email)}`;
    window.location.href = mailto;

    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const inputClasses =
    "w-full bg-transparent border-b border-muted focus:border-accent outline-none py-3 text-primary placeholder:text-text-secondary/50 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-2xl font-light text-primary mb-8">{t("title")}</h3>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-red-500 text-sm bg-red-50 p-3 rounded"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <input
        type="text"
        placeholder={t("namePlaceholder")}
        value={formData.name}
        onChange={(e) => handleChange("name", e.target.value)}
        className={inputClasses}
      />
      <input
        type="email"
        placeholder={t("emailPlaceholder")}
        value={formData.email}
        onChange={(e) => handleChange("email", e.target.value)}
        className={inputClasses}
      />
      <input
        type="text"
        placeholder={t("subjectPlaceholder")}
        value={formData.subject}
        onChange={(e) => handleChange("subject", e.target.value)}
        className={inputClasses}
      />
      <textarea
        placeholder={t("messagePlaceholder")}
        value={formData.message}
        onChange={(e) => handleChange("message", e.target.value)}
        rows={4}
        className={`${inputClasses} resize-none`}
      />
      <Button type="submit" variant="primary">
        {t("send")}
      </Button>
    </form>
  );
}
