"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactValues } from "@/lib/forms";

const fields = {
  fullName: {
    label: "Full name",
    placeholder: "Your full name",
    autoComplete: "name",
  },
  email: {
    label: "Email address",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  phone: {
    label: "Phone number",
    placeholder: "(307) 555-0123",
    autoComplete: "tel",
  },
} as const;

export function ContactForm() {
  const uid = useId();
  const [sent, setSent] = useState<ContactValues | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { fullName: "", email: "", phone: "", message: "" },
  });

  const onSubmit = (values: ContactValues) => {
    setSent(values);
    reset();
  };

  if (sent) {
    const firstName = sent.fullName.trim().split(/\s+/)[0] || "there";
    return (
      <div
        className="rounded-[24px] border border-pine-900/10 bg-white/80 p-7 shadow-[0_24px_60px_-38px_rgba(7,35,29,0.4)] sm:p-9"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-sage-100 text-pine-800">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-3xl leading-tight text-pine-900">
          Thank you, {firstName}.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-500">
          Your message has been prepared for our team. If you need a faster
          response, call{" "}
          <a
            href="tel:+13077422328"
            className="font-semibold text-copper-600 underline-offset-4 hover:underline"
          >
            (307) 742-2328
          </a>
          . We are open Mon-Fri, 8-12 and 1-5.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSent(null)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[24px] border border-pine-900/10 bg-white/80 p-6 shadow-[0_24px_60px_-38px_rgba(7,35,29,0.4)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${uid}-fullName`}>{fields.fullName.label}</Label>
          <Input
            id={`${uid}-fullName`}
            autoComplete={fields.fullName.autoComplete}
            placeholder={fields.fullName.placeholder}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${uid}-fullName-error` : undefined}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p
              id={`${uid}-fullName-error`}
              role="alert"
              className="text-[12px] font-semibold text-red-700"
            >
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${uid}-email`}>{fields.email.label}</Label>
          <Input
            id={`${uid}-email`}
            type="email"
            autoComplete={fields.email.autoComplete}
            placeholder={fields.email.placeholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id={`${uid}-email-error`}
              role="alert"
              className="text-[12px] font-semibold text-red-700"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor={`${uid}-phone`}>{fields.phone.label}</Label>
          <Input
            id={`${uid}-phone`}
            type="tel"
            autoComplete={fields.phone.autoComplete}
            placeholder={fields.phone.placeholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p
              id={`${uid}-phone-error`}
              role="alert"
              className="text-[12px] font-semibold text-red-700"
            >
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor={`${uid}-message`}>Message</Label>
          <Textarea
            id={`${uid}-message`}
            placeholder="How can we help?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${uid}-message-error` : undefined}
            {...register("message")}
          />
          {errors.message ? (
            <p
              id={`${uid}-message-error`}
              role="alert"
              className="text-[12px] font-semibold text-red-700"
            >
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          <Send aria-hidden="true" />
          Send message
        </Button>
        <p className="text-[12px] leading-relaxed text-ink-500">
          We use your details only to respond to your message.
        </p>
      </div>
    </form>
  );
}
