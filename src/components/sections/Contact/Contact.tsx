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
import { ChevronDown } from "lucide-react";

// const CONTACT_ICONS = {
//   email: Mail,
//   phone: Phone,
//   office: MapPin,
// } as const;

const SERVICE_INTEREST_OPTIONS = {
  buyAProperty: "Buy a Property",
  sellAProperty: "Sell a Property",
  rentAProperty: "Rent a Property",
  listMyProperty: "List My Property",
  propertyInvestment: "Property Investment",
  otherEnquiry: "Other Enquiry",
} as const;

const fieldClassName = cn(
  "h-[52px] w-full rounded-[10px]",
  "border border-white/20",
  "bg-white/10",
  "px-5 py-3 shadow-none",
  "text-white",
  "placeholder:text-white/80 placeholder:text-[13px]",
  "outline-none",
  "backdrop-blur-sm",
  "transition-[box-shadow,background-color,border-color] duration-200",
  "focus:border-white/40",
  "focus:bg-white/[0.14]",
  "focus:ring-2 focus:ring-white/20",
  "disabled:cursor-not-allowed disabled:opacity-60",
);

// function ContactInfoList() {
//   return (
//     <ul
//       className="m-0 flex list-none flex-col items-start gap-6 p-0 sm:gap-7"
//       aria-label="Contact information"
//     >
//       {landingContactInfo.map((item) => {
//         const Icon = CONTACT_ICONS[item.id];

//         const content = (
//           <>
//             <span className="block text-base font-semibold text-white sm:text-lg">
//               {item.label}
//             </span>

//             <span className="mt-1 block text-sm leading-5 text-white/70 sm:text-base sm:leading-6">
//               {item.value}
//             </span>
//           </>
//         );

//         return (
//           <li key={item.id} className="flex items-center gap-4">
//             <span
//               className={cn(
//                 "flex size-[60px] shrink-0 items-center justify-center",
//                 "rounded-[20px]",
//                 "border border-white/20",
//                 "bg-white/10",
//               )}
//               aria-hidden="true"
//             >
//               <Icon className="size-6 text-white" strokeWidth={1.75} />
//             </span>

//             {item.href ? (
//
//                 href={item.href}
//                 className={cn(
//                   "group flex min-w-0 flex-col items-start",
//                   "transition-opacity duration-200",
//                   "hover:opacity-80",
//                   "focus-visible:outline-none",
//                   "focus-visible:ring-2",
//                   "focus-visible:ring-white/30",
//                   "focus-visible:ring-offset-2",
//                 )}
//               >
//                 {content}
//               </a>
//             ) : (
//               <div className="flex min-w-0 flex-col items-start">{content}</div>
//             )}
//           </li>
//         );
//       })}
//     </ul>
//   );
// }

function ContactForm() {
  const formId = useId();

  const firstNameId = `${formId}-first-name`;
  const lastNameId = `${formId}-last-name`;
  const emailId = `${formId}-email`;
  const serviceInterestedInId = `${formId}-service-interested-in`;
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
    const serviceInterestedIn = String(
      formData.get("serviceInterestedIn") ?? "",
    ).trim();
    const description = String(formData.get("description") ?? "").trim();

    const payload = {
      fullName: `${firstName} ${lastName}`.trim(),
      email,
      serviceInterestedIn,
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
          <label htmlFor={firstNameId} className="font-normal text-white text-[12px]">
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
          <label htmlFor={lastNameId} className="font-normal text-white text-[12px]">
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
        <label htmlFor={emailId} className="font-normal text-white text-[12px]">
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

      {/* What are you interested in? */}
      <div className="relative flex flex-col gap-2">
        <label
          htmlFor={serviceInterestedInId}
          className="font-normal text-white text-[12px]"
        >
          I'm Interested In
        </label>

        <div className="relative">
          <select
            id={serviceInterestedInId}
            name="serviceInterestedIn"
            required
            defaultValue=""
            disabled={isSubmitting}
            className={cn(
              fieldClassName,
              "cursor-pointer appearance-none pr-12",
            )}
          >
            <option value="" disabled className="text-black">
              Select an option
            </option>

            {Object.entries(SERVICE_INTEREST_OPTIONS).map(([value, label]) => (
              <option
                key={value}
                value={value}
                className="text-black bg-black/30 backdrop-blur-2xl"
              >
                {label}
              </option>
            ))}
          </select>

          <ChevronDown
            className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-white"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Description */}
      <div className="flex flex-col gap-2">
        <label htmlFor={descriptionId} className="font-normal text-white text-[12px]">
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
          "bg-[#0766e8] hover:bg-[#005bd1]!",
          "px-6 text-sm font-semibold text-white",
          "shadow-[var(--shadow-sm)]",
          "transition-all duration-200",
          "hover:bg-[color-mix(in_srgb,var(--color-primary-navy)_92%,white)]",
          "focus:outline-none",
          "focus:ring-2 focus:ring-white/30",
          "focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-60",
        )}
      >
        {isSubmitting ? "Submitting..." : landingContact.submitLabel}
      </button>

      {/* Success */}
      {submitted && (
        <p className="text-center text-sm font-medium text-white" role="status">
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
      // className={cn(
      //   "relative z-20 scroll-mt-28",
      //   // Mobile/tablet: normal document flow, sits below the Hero (no overlap)
      //   "mt-0 pb-10 sm:pb-12 md:pb-16",
      //   // Desktop: pull the section up so the form card floats over the Hero image
      //   "desktop:-mt-40 desktop:pb-24",
      // )}
      className={cn(
        "z-10 w-full",
        // Mobile/tablet: normal flow, sits below Hero, no overlap
        "relative mt-0 bg-[#0b1e2e] pb-10 pt-10 sm:pb-12 sm:pt-12 md:pb-16",
        // Desktop: pinned to the bottom of the shared wrapper, floating over Hero's image
        "desktop:absolute desktop:inset-x-0 desktop:bottom-0 desktop:mt-0 desktop:bg-transparent desktop:pb-20 desktop:pt-0 desktop:pointer-events-none",
      )}
    >
      <Container>
        <motion.div
          className="mx-auto flex w-full flex-col items-start gap-10 desktop:flex-row desktop:items-end desktop:justify-end desktop:gap-20"
          variants={fadeUp}
          {...scrollRevealProps}
        >
          {/* Left - Contact Information */}
          {/* <div className="flex w-full shrink-0 flex-col items-start gap-8 desktop:max-w-[420px]">
            <div className="flex w-full flex-col items-start gap-5 sm:gap-7">
              <h2
                id="contact-heading"
                className="m-0 w-full text-2xl font-medium capitalize leading-tight text-white sm:text-3xl"
              >
                {landingContact.heading}
              </h2>

              <p className="m-0 w-full text-sm font-normal leading-6 text-white/80 sm:text-base sm:leading-7">
                {landingContact.supporting}
              </p>
            </div>

            <ContactInfoList />
          </div> */}

          {/* Contact Form - glass card floating over the Hero image */}
          <div
            className={cn(
              "w-full rounded-[16px]",
              "border border-white/15",
              "bg-white/5 desktop:bg-black/30",
              "backdrop-blur-2xl",
              "shadow-2xl",
              "p-5 sm:p-6 md:p-7 desktop:max-w-[600px] desktop:p-8",
              "pointer-events-auto",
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
