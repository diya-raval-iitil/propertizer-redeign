import { memo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { buttonHover } from "@/animations";
import sendIcon from "@/assets/icons/icon-send.svg";
import { cn } from "@/lib/cn";

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

type NewsletterFormProps = {
  placeholder?: string;
  className?: string;
  onSubmitSuccess?: (email: string) => void;
};

function NewsletterFormComponent({
  placeholder = "Enter your email",
  className,
  onSubmitSuccess,
}: NewsletterFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = handleSubmit((values) => {
    onSubmitSuccess?.(values.email);
    setSubmitted(true);
    reset();
  });

  return (
    <form
      className={cn("flex w-full flex-col gap-2", className)}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="flex w-full items-stretch gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder={placeholder}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "newsletter-email-error" : undefined}
          className="min-h-[46px] min-w-0 flex-1 border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] px-[17px] py-[13px] font-[family-name:var(--font-body)] text-sm leading-none text-[var(--color-white)] placeholder:text-[#6b7280] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]"
          {...register("email")}
        />
        <motion.button
          type="submit"
          disabled={isSubmitting}
          aria-label="Subscribe to newsletter"
          className="inline-flex min-h-[46px] w-[50px] shrink-0 items-center justify-center self-stretch rounded-[var(--radius-sm)] bg-[var(--color-primary-blue)] p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-mint)] disabled:opacity-70"
          variants={buttonHover}
          initial="rest"
          animate="rest"
          whileHover="hover"
        >
          <img
            src={sendIcon}
            alt=""
            className="block h-4 w-[19px] object-contain"
            aria-hidden
          />
        </motion.button>
      </div>
      {errors.email ? (
        <p id="newsletter-email-error" className="text-xs text-[#fca5a5]" role="alert">
          {errors.email.message}
        </p>
      ) : null}
      {submitted && !errors.email ? (
        <p className="text-xs text-[var(--color-mint)]" role="status">
          Thanks for subscribing.
        </p>
      ) : null}
    </form>
  );
}

export const NewsletterForm = memo(NewsletterFormComponent);
