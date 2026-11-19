"use client";

import { useId, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  appointmentSchema,
  type AppointmentValues,
} from "@/lib/forms";
import { cn } from "@/lib/utils";

const steps = [
  { title: "Visit reason", hint: "What brings you in?" },
  { title: "Preferred time", hint: "When works for you?" },
  { title: "Your details", hint: "How we can reach you" },
] as const;

const reasons = [
  { value: "new-patient", label: "New patient visit" },
  { value: "cleaning-exam", label: "Cleaning & exam" },
  { value: "existing-treatment", label: "Existing treatment" },
  { value: "something-else", label: "Something else" },
] as const;

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

const times = [
  { value: "Morning (8-12)", label: "Morning", hint: "8-12" },
  { value: "Afternoon (1-5)", label: "Afternoon", hint: "1-5" },
] as const;

export function AppointmentForm() {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState<AppointmentValues | null>(null);
  const {
    control,
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<AppointmentValues>({
    resolver: zodResolver(appointmentSchema),
    mode: "onTouched",
    defaultValues: {
      reason: undefined,
      day: undefined,
      time: undefined,
      fullName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const selectedDay = useWatch({ control, name: "day" });
  const selectedTime = useWatch({ control, name: "time" });
  const selectedReason = useWatch({ control, name: "reason" });

  const next = async () => {
    const valid =
      step === 0
        ? await trigger(["reason"])
        : step === 1
          ? await trigger(["day", "time"])
          : true;

    if (valid) setStep((value) => Math.min(2, value + 1));
  };

  const back = () => setStep((value) => Math.max(0, value - 1));

  const onSubmit = (values: AppointmentValues) => {
    setSent(values);
  };

  if (sent) {
    return (
      <div
        className="rounded-[28px] border border-pine-900/10 bg-white/80 p-7 shadow-[0_24px_60px_-38px_rgba(7,35,29,0.4)] sm:p-10"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-sage-100 text-pine-800">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-3xl leading-tight text-pine-900 sm:text-4xl">
          Your request is ready, {sent.fullName.split(" ")[0]}.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-500">
          We have your request for{" "}
          <strong className="text-pine-900">
            {sent.day}, {sent.time.toLowerCase()}
          </strong>
          . Our team will follow up to confirm your visit. If you need to reach
          us sooner, call{" "}
          <a
            href="tel:+13077422328"
            className="font-semibold text-copper-600 underline-offset-4 hover:underline"
          >
            (307) 742-2328
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="copper">
            <a href="tel:+13077422328">
              <CalendarCheck aria-hidden="true" />
              Call the office
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSent(null);
              setStep(0);
            }}
          >
            Start another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[28px] border border-pine-900/10 bg-white/80 p-6 shadow-[0_24px_60px_-38px_rgba(7,35,29,0.4)] sm:p-8"
    >
      <div className="mb-8">
        <div className="flex items-center justify-between gap-2">
          {steps.map((item, index) => (
            <div key={item.title} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold transition-colors",
                  index <= step
                    ? "bg-pine-900 text-ivory-50"
                    : "bg-sage-100 text-pine-900/50",
                )}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span
                className={cn(
                  "hidden text-[11px] font-bold uppercase tracking-[0.14em] sm:block",
                  index === step ? "text-pine-900" : "text-ink-500",
                )}
              >
                {item.title}
              </span>
              {index < steps.length - 1 ? (
                <span
                  className={cn(
                    "ml-auto h-px flex-1",
                    index < step ? "bg-pine-900/40" : "bg-pine-900/10",
                  )}
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] font-semibold text-ink-500" aria-live="polite">
          Step {step + 1} of 3 — {steps[step].hint}
        </p>
      </div>

      {step === 0 ? (
        <fieldset>
          <legend className="mb-4 font-display text-2xl text-pine-900">
            What brings you in?
          </legend>
          <Controller
            control={control}
            name="reason"
            render={({ field }) => (
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                aria-label="Reason for your visit"
                aria-invalid={Boolean(errors.reason)}
                aria-describedby={errors.reason ? `${uid}-reason-error` : undefined}
              >
                {reasons.map((reason) => (
                  <RadioGroupItem key={reason.value} value={reason.value}>
                    {reason.label}
                  </RadioGroupItem>
                ))}
              </RadioGroup>
            )}
          />
          {errors.reason ? (
            <p
              id={`${uid}-reason-error`}
              role="alert"
              className="mt-3 text-[12px] font-semibold text-red-700"
            >
              {errors.reason.message}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      {step === 1 ? (
        <div className="space-y-7">
          <fieldset>
            <legend className="mb-4 font-display text-2xl text-pine-900">
              Preferred day
            </legend>
            <Controller
              control={control}
              name="day"
              render={({ field }) => (
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  aria-label="Preferred day"
                  aria-invalid={Boolean(errors.day)}
                  aria-describedby={errors.day ? `${uid}-day-error` : undefined}
                  className="grid-cols-2 sm:grid-cols-3"
                >
                  {days.map((day) => (
                    <RadioGroupItem key={day} value={day} className="px-3 py-3 text-[14px]">
                      {day}
                    </RadioGroupItem>
                  ))}
                </RadioGroup>
              )}
            />
            {errors.day ? (
              <p
                id={`${uid}-day-error`}
                role="alert"
                className="mt-3 text-[12px] font-semibold text-red-700"
              >
                {errors.day.message}
              </p>
            ) : null}
          </fieldset>

          <fieldset>
            <legend className="mb-4 font-display text-2xl text-pine-900">
              Preferred time
            </legend>
            <Controller
              control={control}
              name="time"
              render={({ field }) => (
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  aria-label="Preferred time"
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={errors.time ? `${uid}-time-error` : undefined}
                  className="grid-cols-2"
                >
                  {times.map((time) => (
                    <RadioGroupItem key={time.value} value={time.value}>
                      <span className="flex items-baseline gap-2">
                        <span>{time.label}</span>
                        <span className="text-[12px] font-semibold text-ink-500">
                          {time.hint}
                        </span>
                      </span>
                    </RadioGroupItem>
                  ))}
                </RadioGroup>
              )}
            />
            {errors.time ? (
              <p
                id={`${uid}-time-error`}
                role="alert"
                className="mt-3 text-[12px] font-semibold text-red-700"
              >
                {errors.time.message}
              </p>
            ) : null}
          </fieldset>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${uid}-name`}>Full name</Label>
            <Input
              id={`${uid}-name`}
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? `${uid}-name-error` : undefined}
              {...register("fullName")}
            />
            {errors.fullName ? (
              <p
                id={`${uid}-name-error`}
                role="alert"
                className="text-[12px] font-semibold text-red-700"
              >
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={`${uid}-email`}>Email address</Label>
            <Input
              id={`${uid}-email`}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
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
            <Label htmlFor={`${uid}-phone`}>Phone number</Label>
            <Input
              id={`${uid}-phone`}
              type="tel"
              autoComplete="tel"
              placeholder="(307) 555-0123"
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
            <Label htmlFor={`${uid}-message`}>Message (optional)</Label>
            <Textarea
              id={`${uid}-message`}
              placeholder="Anything we should know before your visit?"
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

          <div className="rounded-2xl border border-pine-900/10 bg-sage-100/60 p-4 text-[13px] text-pine-800 sm:col-span-2">
            <p className="font-bold">Your request</p>
            <p className="mt-1">
              {selectedDay} · {selectedTime} ·{" "}
              {reasons.find((reason) => reason.value === selectedReason)?.label}
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={back}
          disabled={step === 0}
          className={step === 0 ? "invisible" : ""}
        >
          <ArrowLeft aria-hidden="true" />
          Back
        </Button>

        {step < 2 ? (
          <Button type="button" onClick={next}>
            Continue
            <ArrowRight aria-hidden="true" />
          </Button>
        ) : (
          <Button type="submit" size="lg">
            <Send aria-hidden="true" />
            Send request
          </Button>
        )}
      </div>
    </form>
  );
}
