"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info, Send } from "lucide-react";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Magnetic } from "@/components/motion/Magnetic";

type SubmissionState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "not_configured"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const [submission, setSubmission] = React.useState<SubmissionState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmission({ status: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.ok && data.ok) {
        setSubmission({
          status: "success",
          message: data.message ?? "Your message has been delivered.",
        });
        reset();
        return;
      }

      if (response.status === 503 || data.code === "NOT_CONFIGURED") {
        setSubmission({
          status: "not_configured",
          message:
            data.message ??
            "Email delivery service is not configured on the server yet.",
        });
        return;
      }

      setSubmission({
        status: "error",
        message:
          data.message ?? "Something went wrong while submitting the form.",
      });
    } catch {
      setSubmission({
        status: "error",
        message: "Unable to reach the server. Please try again later.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-xl border border-border bg-surface p-6 sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name ? (
            <p className="text-xs text-red-400" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-xs text-red-400" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          type="text"
          placeholder="Project inquiry, internship, or collaboration"
          aria-invalid={Boolean(errors.subject)}
          {...register("subject")}
        />
        {errors.subject ? (
          <p className="text-xs text-red-400" role="alert">
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          placeholder="Share a brief overview of your project, timeline, or opportunity..."
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-xs text-red-400" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {submission.status === "success" ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submission.message}</span>
        </div>
      ) : null}

      {submission.status === "not_configured" ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-primary/30 bg-primary/10 p-3.5 text-sm text-secondary-foreground"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" aria-hidden="true" />
          <span>{submission.message}</span>
        </div>
      ) : null}

      {submission.status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submission.message}</span>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-4 pt-1">
        <p className="text-xs text-muted-foreground">
          Validated with Zod before submission.
        </p>
        <Magnetic strength={0.22}>
          <Button type="submit" disabled={isSubmitting}>
            <Send className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </Magnetic>
      </div>
    </form>
  );
}
