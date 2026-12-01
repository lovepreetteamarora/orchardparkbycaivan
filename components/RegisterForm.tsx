"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PENDING_LEAD_STORAGE_KEY } from "@/components/LeadConversion";
import { captureCurrentAttribution } from "@/lib/attribution";
import type { BuyerResource } from "@/lib/buyer-resources";
import { CONTACT, FORM_OPTIONS } from "@/lib/project";

type FormStatus = "idle" | "sending" | "error";

interface RegisterFormProps {
  variant?: "dark" | "light";
  compact?: boolean;
  formName?: "hero" | "register" | "blog" | "location" | "buyer_resource";
  headingId?: string;
  heading?: string;
  subheading?: string;
  defaultInterest?: string;
  requestedResource?: BuyerResource["id"];
}

export function RegisterForm({
  variant = "dark",
  compact = false,
  formName = "register",
  headingId,
  heading = "Get Orchard Park Floor Plans & Pricing",
  subheading = "Register with Team Arora for VIP alerts the moment Caivan releases floor plans, lot widths, and first-release pricing.",
  defaultInterest = "",
  requestedResource,
}: RegisterFormProps) {
  const uid = useId();
  const formHeadingId = headingId ?? `${uid}-heading`;
  const router = useRouter();
  const submissionIdRef = useRef<string | null>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const dark = variant === "dark";

  const wrapperClass = dark
    ? "rounded-sm border border-white/20 bg-canopy/90 p-6 text-white shadow-2xl backdrop-blur-md sm:p-8"
    : "rounded-sm border border-orchard/20 bg-white p-6 text-ink shadow-sm sm:p-8";

  const labelClass = dark
    ? "mb-1.5 block text-xs font-medium tracking-wide text-white/90"
    : "mb-1.5 block text-xs font-semibold tracking-wide text-muted";

  const inputClass = dark
    ? "w-full rounded-sm border border-white/25 bg-forest/70 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-lime focus:outline-none"
    : "w-full rounded-sm border border-orchard/25 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-orchard focus:outline-none";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setErrorMessage("");

    try {
      submissionIdRef.current ??= crypto.randomUUID();
      const pageUrl = window.location.href;
      const attribution = captureCurrentAttribution();

      const payload = {
        firstName: String(formData.get("firstName") ?? "").trim(),
        lastName: String(formData.get("lastName") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        isRealtor: String(formData.get("isRealtor") ?? ""),
        workingWithRealtor: String(
          formData.get("workingWithRealtor") ?? "",
        ),
        interest: String(formData.get("interest") ?? ""),
        heardAbout: String(formData.get("heardAbout") ?? ""),
        message: String(formData.get("message") ?? "").trim(),
        website: String(formData.get("website") ?? ""),
        consent: formData.get("consent") === "on",
        smsConsent: formData.get("smsConsent") === "on",
        formName,
        requestedResource,
        pageUrl,
        attribution,
        submissionId: submissionIdRef.current,
      };

      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = (await res.json().catch(() => ({}))) as {
        leadAccepted?: boolean;
        leadId?: string;
        error?: string;
      };

      if (!res.ok || !body.leadAccepted || !body.leadId) {
        throw new Error(
          body.error ||
            "We could not submit your registration. Please try again or call 416-910-8923.",
        );
      }

      try {
        sessionStorage.setItem(
          PENDING_LEAD_STORAGE_KEY,
          JSON.stringify({
            id: body.leadId,
            time: Date.now(),
            formName: `orchard_park_${formName}`,
            interest: payload.interest,
            isRealtor: payload.isRealtor,
          }),
        );
      } catch {
        // Blocked storage must not prevent confirmation navigation.
      }

      form.reset();
      submissionIdRef.current = null;
      router.push("/thank-you");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call Team Arora at 416-910-8923.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={wrapperClass}
      aria-labelledby={formHeadingId}
      aria-busy={status === "sending"}
    >
      <p className={`eyebrow ${dark ? "text-lime" : "text-orchard"}`}>
        {requestedResource ? "Orchard Park buyer request" : "Orchard Park · Caledon VIP List"}
      </p>
      <h2
        id={formHeadingId}
        className={`mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {heading}
      </h2>
      <p
        className={`mt-2 text-xs leading-relaxed sm:text-sm ${
          dark ? "text-white/75" : "text-muted"
        }`}
      >
        {subheading}
      </p>

      <div className="mt-5 space-y-3.5">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-first`} className={labelClass}>
              First name *
            </label>
            <input
              id={`${uid}-first`}
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              maxLength={80}
              placeholder="First name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${uid}-last`} className={labelClass}>
              Last name *
            </label>
            <input
              id={`${uid}-last`}
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              maxLength={80}
              placeholder="Last name"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-email`} className={labelClass}>
              Email address *
            </label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${uid}-phone`} className={labelClass}>
              Phone number *
            </label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              minLength={10}
              maxLength={40}
              placeholder="(416) 555-0199"
              className={inputClass}
            />
          </div>
        </div>

        <div className={compact ? "space-y-3.5" : "grid gap-3.5 sm:grid-cols-2"}>
          <div>
            <label htmlFor={`${uid}-interest`} className={labelClass}>
              Home type of interest *
            </label>
            <select
              id={`${uid}-interest`}
              name="interest"
              required
              defaultValue={defaultInterest || ""}
              className={inputClass}
            >
              <option value="" disabled className="bg-forest text-white">
                Select home type
              </option>
              {FORM_OPTIONS.interest.map((option) => (
                <option
                  key={option}
                  value={option}
                  className="bg-forest text-white"
                >
                  {option}
                </option>
              ))}
            </select>
          </div>

          {!compact && (
            <div>
              <label htmlFor={`${uid}-working`} className={labelClass}>
                Working with a REALTOR®? *
              </label>
              <select
                id={`${uid}-working`}
                name="workingWithRealtor"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled className="bg-forest text-white">
                  Please select
                </option>
                {FORM_OPTIONS.workingWithRealtor.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-forest text-white"
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Required unselected REALTOR® radio group (maps cleanly to shared table is_realtor) */}
        <fieldset
          className={`rounded-sm border px-3.5 py-2.5 ${
            dark ? "border-white/20 bg-forest/45" : "border-orchard/20 bg-mist/50"
          }`}
        >
          <legend className={`px-1 text-xs font-semibold ${dark ? "text-white/90" : "text-ink"}`}>
            Are you a REALTOR®? *
          </legend>
          <div className="mt-1 flex items-center gap-6 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="isRealtor"
                value="no"
                required
                className={`h-4 w-4 ${dark ? "accent-lime" : "accent-orchard"}`}
              />
              <span>No</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="isRealtor"
                value="yes"
                required
                className={`h-4 w-4 ${dark ? "accent-lime" : "accent-orchard"}`}
              />
              <span>Yes</span>
            </label>
          </div>
        </fieldset>

        {!compact && (
          <>
            <div>
              <label htmlFor={`${uid}-heard`} className={labelClass}>
                How did you hear about Orchard Park?
              </label>
              <select
                id={`${uid}-heard`}
                name="heardAbout"
                defaultValue="Google Search"
                className={inputClass}
              >
                {FORM_OPTIONS.heardAbout.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-forest text-white"
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-message`} className={labelClass}>
                Questions or preferences (optional)
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={2}
                maxLength={1500}
                placeholder="Preferred bedrooms, lot size, timeline, or comparison with Five Oaks / Aura / Navera..."
                className={inputClass}
              />
            </div>
          </>
        )}

        {/* Anti-spam honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input
            id={`${uid}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Consent checkboxes */}
        <div className="space-y-2 pt-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed">
            <input
              type="checkbox"
              name="consent"
              required
              className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "accent-lime" : "accent-orchard"}`}
            />
            <span className={dark ? "text-white/80" : "text-muted"}>
              I agree to receive email and phone updates from{" "}
              <strong className={dark ? "text-white" : "text-ink"}>
                {CONTACT.team}
              </strong>{" "}
              about Orchard Park by Caivan and have read the{" "}
              <Link
                href="/privacy-policy"
                className={`underline underline-offset-2 ${
                  dark ? "text-lime" : "text-orchard"
                }`}
              >
                Privacy Policy
              </Link>
              . *
            </span>
          </label>

          {!compact && (
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed">
              <input
                type="checkbox"
                name="smsConsent"
                className="mt-0.5 h-4 w-4 shrink-0 accent-lime"
              />
              <span className={dark ? "text-white/70" : "text-muted"}>
                Optional: Also send me SMS release-day alerts for Orchard Park.
              </span>
            </label>
          )}
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-sm border border-red-400/50 bg-red-950/60 px-3 py-2 text-xs text-red-100"
          >
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className={`flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors disabled:opacity-60 ${
            dark
              ? "bg-lime text-forest hover:bg-lime-bright"
              : "bg-orchard text-white hover:bg-canopy"
          }`}
        >
          <span>
            {status === "sending"
              ? "Sending…"
              : requestedResource
                ? "Send my request"
                : "Register for VIP Floor Plans & Pricing"}
          </span>
          <span aria-hidden="true">↗</span>
        </button>

        <p
          className={`text-[11px] leading-relaxed ${
            dark ? "text-white/60" : "text-muted"
          }`}
        >
          Independent brokerage registration via {CONTACT.team} (
          {CONTACT.brokerage}). Not the builder’s official form; no property
          reservation.
        </p>
      </div>
    </form>
  );
}
