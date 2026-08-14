"use client";

import { type FormEvent, useId, useState } from "react";
import { motion } from "framer-motion";

import { fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { landingContact } from "@/content";
import { cn } from "@/lib/cn";
import { api } from "@/lib/api";
import { getErrorMessage } from "@/lib/errors";
import { endpoints } from "@/services/api/endpoints";
import { landingContactInfo } from "@/content/propertizor";
import { Mail, MapPin, Phone } from "lucide-react";

const CONTACT_ICONS = {
  email: Mail,
  phone: Phone,
  office: MapPin,
} as const;

const fieldClassName = cn(
  "h-[52px] w-full rounded-[10px]",
  "border border-[var(--color-border)]",
  "bg-[rgba(0,0,0,0.04)]",
  "px-5 py-3 shadow-none",
  "text-[var(--color-text-primary)]",
  "placeholder:text-[var(--color-text-secondary)]",
  "outline-none",
  "transition-[box-shadow,background-color,border-color] duration-200",
  "focus:border-[var(--color-primary-navy)]/40",
  "focus:bg-[rgba(0,0,0,0.02)]",
  "focus:ring-2 focus:ring-[var(--color-primary-navy)]/10",
  "disabled:cursor-not-allowed disabled:opacity-60",
);

function ContactInfoList() {
  return (
    <ul
      className="m-0 flex list-none flex-col items-start gap-6 p-0 sm:gap-7"
      aria-label="Contact information"
    >
      {landingContactInfo.map((item) => {
        const Icon = CONTACT_ICONS[item.id];

        const content = (
          <>
            <span className="block text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
              {item.label}
            </span>

            <span className="mt-1 block text-sm leading-5 text-[var(--color-text-secondary)] sm:text-base sm:leading-6">
              {item.value}
            </span>
          </>
        );

        return (
          <li key={item.id} className="flex items-center gap-4">
            <span
              className={cn(
                "flex size-[60px] shrink-0 items-center justify-center",
                "rounded-[20px]",
                "border border-[var(--color-border)]",
                "bg-[var(--color-white)]",
              )}
              aria-hidden="true"
            >
              <Icon
                className="size-6 text-[var(--color-primary)]"
                strokeWidth={1.75}
              />
            </span>

            {item.href ? (
              <a
                href={item.href}
                className={cn(
                  "group flex min-w-0 flex-col items-start",
                  "transition-opacity duration-200",
                  "hover:opacity-80",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-[var(--color-primary-navy)]/30",
                  "focus-visible:ring-offset-2",
                )}
              >
                {content}
              </a>
            ) : (
              <div className="flex min-w-0 flex-col items-start">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ContactForm() {
  const formId = useId();

  const firstNameId = `${formId}-first-name`;
  const lastNameId = `${formId}-last-name`;
  const emailId = `${formId}-email`;
  const subjectId = `${formId}-subject`;
  const descriptionId = `${formId}-description`;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();

    const payload = {
      fullName: `${firstName} ${lastName}`.trim(),
      email,
      subject,
      description,
      brand: "propertizer",
    };

    try {
      await api.post(endpoints.contact, payload);

      setSubmitted(true);
      form.reset();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-5"
      aria-labelledby={`${formId}-title`}
    >
      <span id={`${formId}-title`} className="sr-only">
        Contact form
      </span>

      {/* First Name + Last Name */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor={firstNameId}
            className="font-normal text-[var(--color-text-primary)]"
          >
            {landingContact.fields.firstName.label}
          </label>

          <input
            id={firstNameId}
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            placeholder={landingContact.fields.firstName.placeholder}
            disabled={isSubmitting}
            className={fieldClassName}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor={lastNameId}
            className="font-normal text-[var(--color-text-primary)]"
          >
            {landingContact.fields.lastName.label}
          </label>

          <input
            id={lastNameId}
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            placeholder={landingContact.fields.lastName.placeholder}
            disabled={isSubmitting}
            className={fieldClassName}
          />
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor={emailId}
          className="font-normal text-[var(--color-text-primary)]"
        >
          {landingContact.fields.email.label}
        </label>

        <input
          id={emailId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={landingContact.fields.email.placeholder}
          disabled={isSubmitting}
          className={fieldClassName}
        />
      </div>

      {/* Subject */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor={subjectId}
          className="font-normal text-[var(--color-text-primary)]"
        >
          {landingContact.fields.subject.label}
        </label>

        <input
          id={subjectId}
          name="subject"
          type="text"
          required
          placeholder={landingContact.fields.subject.placeholder}
          disabled={isSubmitting}
          className={fieldClassName}
        />
      </div>

      {/* Description */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor={descriptionId}
          className="font-normal text-[var(--color-text-primary)]"
        >
          {landingContact.fields.description.label}
        </label>

        <textarea
          id={descriptionId}
          name="description"
          rows={5}
          placeholder={landingContact.fields.description.placeholder}
          disabled={isSubmitting}
          className={cn(fieldClassName, "min-h-[130px] resize-none py-4")}
        />
      </div>

      {/* API Error */}
      {errorMessage && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {errorMessage}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "flex h-12 w-full items-center justify-center cursor-pointer",
          "rounded-[10px]",
          "bg-[var(--color-primary-navy)]",
          "px-6 text-sm font-semibold text-white",
          "shadow-[var(--shadow-sm)]",
          "transition-all duration-200",
          "hover:bg-[color-mix(in_srgb,var(--color-primary-navy)_92%,white)]",
          "focus:outline-none",
          "focus:ring-2 focus:ring-[var(--color-primary-navy)]/30",
          "focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-60",
        )}
      >
        {isSubmitting ? "Submitting..." : landingContact.submitLabel}
      </button>

      {/* Success */}
      {submitted && (
        <p
          className="text-center text-sm font-medium text-[var(--color-primary-navy)]"
          role="status"
        >
          Thank you! We&apos;ll get back to you shortly.
        </p>
      )}
    </form>
  );
}

function ContactSectionComponent() {
  return (
    <section
      id={landingContact.id}
      aria-labelledby="contact-heading"
      className="relative scroll-mt-28 bg-[#f3f3f5] py-10 sm:py-12 md:py-16 lg:py-20"
    >
      <Container>
        <motion.div
          className="mx-auto flex w-full flex-col items-start gap-10 desktop:flex-row desktop:justify-between desktop:gap-20"
          variants={fadeUp}
          {...scrollRevealProps}
        >
          {/* Left - Contact Information */}
          <div className="flex w-full shrink-0 flex-col items-start gap-8 desktop:max-w-[420px]">
            <div className="flex w-full flex-col items-start gap-5 sm:gap-7">
              <h2
                id="contact-heading"
                className="m-0 w-full text-2xl font-medium capitalize leading-tight text-[var(--color-text-primary)] sm:text-3xl"
              >
                {landingContact.heading}
              </h2>

              <p className="m-0 w-full text-sm font-normal leading-6 text-[var(--color-text-primary)] sm:text-base sm:leading-7">
                {landingContact.supporting}
              </p>
            </div>

            <ContactInfoList />
          </div>

          {/* Right - Contact Form */}
          <div
            className={cn(
              "w-full rounded-[16px]",
              "border border-[var(--color-border)]",
              "bg-[var(--color-white)]",
              "p-5 sm:p-6 md:p-7 desktop:max-w-[600px] desktop:p-8",
            )}
          >
            <ContactForm />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export const Contact = ContactSectionComponent;
