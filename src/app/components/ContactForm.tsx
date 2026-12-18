
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  
async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setIsSubmitting(true);
  setError("");

  const formData = new FormData(event.currentTarget);

  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/yasova0401@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const result = await response.json();

    if (!response.ok || result.success !== "true") {
      throw new Error(result.message || "Submission failed.");
    }

    setError("");
    setIsSuccess(true);
    event.currentTarget.reset();

  } catch (error) {
    console.error("YASOVA form submission error:", error);

    setError(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );
  } finally {
    setIsSubmitting(false);
  }
}


  if (isSuccess) {
    return (
      <div className="rounded-3xl border border-violet-400/20 bg-white/[0.035] p-10 text-center shadow-2xl shadow-violet-950/20 sm:p-14">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-violet-500/15 text-3xl text-violet-300">
          ✓
        </div>

        <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-violet-300">
        / ENQUIRY RECEIVED
        </p>

        <h3 className="text-3xl font-semibold text-white">
          Thank you for contacting YASOVA!
        </h3>

        <p className="mt-5 text-sm leading-7 text-zinc-400">
          Your project enquiry has been received successfully.
          We appreciate your interest in working with us and
          will get back to you soon.
        </p>

        <button
          type="button"
          onClick={() => {
  setIsSuccess(false);
  setError("");
}}
          className="mt-8 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <input
        type="hidden"
        name="_subject"
        value="New Project Enquiry - YASOVA Website"
      />

      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="true" />

      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-zinc-300">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          required
          className="w-full rounded-xl border border-white/10 bg-[#08070D] px-4 py-3.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-400"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-zinc-300">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          className="w-full rounded-xl border border-white/10 bg-[#08070D] px-4 py-3.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-400"
        />
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block text-sm text-zinc-300">
          Service Required
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="w-full rounded-xl border border-white/10 bg-[#08070D] px-4 py-3.5 text-sm text-zinc-300 outline-none focus:border-violet-400"
        >
          <option value="" disabled>Select a service</option>
          <option value="Web Development">Web Development</option>
          <option value="AI & Automation">AI & Automation</option>
          <option value="Custom Software">Custom Software</option>
          <option value="Mobile Applications">Mobile Applications</option>
          <option value="Other">Other / Not Sure Yet</option>
        </select>
      </div>

      <div>
        <label htmlFor="budget" className="mb-2 block text-sm text-zinc-300">
          Estimated Budget <span className="text-zinc-600">(Optional)</span>
        </label>
        <select
          id="budget"
          name="budget"
          defaultValue=""
          className="w-full rounded-xl border border-white/10 bg-[#08070D] px-4 py-3.5 text-sm text-zinc-300 outline-none focus:border-violet-400"
        >
          <option value="">Select your budget</option>
          <option value="Below ₹10,000">Below ₹10,000</option>
          <option value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</option>
          <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
          <option value="₹50,000+">₹50,000+</option>
          <option value="Not decided">Not decided</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-zinc-300">
          Project Description
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your idea and requirements..."
          required
          className="w-full resize-none rounded-xl border border-white/10 bg-[#08070D] px-4 py-3.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-400"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending Enquiry..." : "Submit Project Enquiry"}
        {!isSubmitting && <span className="ml-2">↗</span>}
      </button>

      <p className="text-center text-xs text-zinc-600">
        We respect your privacy and project information.
      </p>
    </form>
  );
}
