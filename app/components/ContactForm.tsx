
"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

interface ContactFormProps {
  enquiryTypes: string[];
}

export default function ContactForm({
  enquiryTypes,
}: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!formRef.current || loading) return;

    setLoading(true);
    setStatus("");
    setSuccess(false);

    try {
      // Generate submission time only when the form is submitted
      const submissionTime = new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });

      const timeInput =
        formRef.current.querySelector<HTMLInputElement>(
          'input[name="time"]'
        );

      if (timeInput) {
        timeInput.value = submissionTime;
      }

      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        {
          publicKey:
            process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
      );

      setSuccess(true);
      setStatus(
        "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon."
      );

      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      setSuccess(false);
      setStatus(
        "Unable to send your enquiry. Please try again or contact us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Submission Time */}
      <input type="hidden" name="time" defaultValue="" />

      {/* Name and Company */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Enter your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-semibold">
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            maxLength={150}
            autoComplete="organization"
            placeholder="Your company name"
            className={inputClass}
          />
        </div>
      </div>

      {/* Email and Phone */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
        </div>
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className="mb-2 block text-sm font-semibold">
          What Service Are You Interested In? *
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            Select a service
          </option>

          {enquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Budget */}
      <div>
        <label htmlFor="budget" className="mb-2 block text-sm font-semibold">
          Estimated Project Budget
        </label>
        <select
          id="budget"
          name="budget"
          defaultValue=""
          className={inputClass}
        >
          <option value="">Select your budget (optional)</option>
          <option value="Under ₹25,000">Under ₹25,000</option>
          <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
          <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
          <option value="₹1,00,000 – ₹5,00,000">₹1,00,000 – ₹5,00,000</option>
          <option value="Above ₹5,00,000">Above ₹5,00,000</option>
          <option value="To be discussed">To be discussed</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold">
          Tell Us About Your Requirements *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          placeholder="Describe your project, goals or requirements..."
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Success / Error Message */}
      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 text-sm font-medium ${
            success
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-[#1769FF] px-7 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending Enquiry..." : "Submit Enquiry →"}
      </button>

      <p className="text-center text-xs leading-6 text-slate-500">
        Your details will be handled securely and used to respond to your enquiry.
      </p>
    </form>
  );
}
