"use client";

import { useState } from "react";
import { validateEnquiry, HOTEL_CATEGORIES } from "@/lib/validateEnquiry";

const initialFormData = {
  fullName: "",
  countryCode: "+91",
  contactNumber: "",
  email: "",
  dateOfTravel: "",
  numberOfPeople: 1,
  numberOfChildren: 0,
  hotelCategory: "Standard",
};

// Form status states: "idle" | "submitting" | "success" | "error"
export default function EnquiryForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // 1. Client-side validation first (fast feedback, good UX).
    const { valid, errors } = validateEnquiry(formData);
    setFieldErrors(errors);

    if (!valid) {
      setStatus("idle");
      return;
    }

    // 2. Submit to the API. The server re-validates everything again,
    // since client-side validation can always be bypassed.
    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        setStatus("success");
        setStatusMessage(
          result.message || "Enquiry submitted successfully."
        );
        setFormData(initialFormData);
        setFieldErrors({});
        return;
      }

      // Server-side validation failure or handled error.
      if (result?.errors) {
        setFieldErrors(result.errors);
      }
      setStatus("error");
      setStatusMessage(
        result?.message ||
          "Something went wrong while submitting your enquiry. Please try again."
      );
    } catch (err) {
      // Network failure, etc.
      setStatus("error");
      setStatusMessage(
        "Something went wrong while submitting your enquiry. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-100 bg-brand-50 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white">
          ✓
        </div>
        <h3 className="mt-4 text-xl font-semibold text-brand-800">
          Enquiry submitted successfully
        </h3>
        <p className="mt-2 text-sm text-brand-700">
          {statusMessage} Our travel expert will contact you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-brand-600 px-6 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-100"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          placeholder="Your full name"
        />
        {fieldErrors.fullName && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label htmlFor="countryCode" className="block text-sm font-medium text-gray-700">
            Country Code
          </label>
          <input
            id="countryCode"
            name="countryCode"
            type="text"
            value={formData.countryCode}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            placeholder="+91"
          />
          {fieldErrors.countryCode && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.countryCode}</p>
          )}
        </div>

        <div className="col-span-2">
          <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700">
            Contact Number
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            value={formData.contactNumber}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            placeholder="9876543210"
          />
          {fieldErrors.contactNumber && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.contactNumber}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          placeholder="you@example.com"
        />
        {fieldErrors.email && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="dateOfTravel" className="block text-sm font-medium text-gray-700">
          Date of Travel
        </label>
        <input
          id="dateOfTravel"
          name="dateOfTravel"
          type="date"
          value={formData.dateOfTravel}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        {fieldErrors.dateOfTravel && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.dateOfTravel}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="numberOfPeople" className="block text-sm font-medium text-gray-700">
            Number of People
          </label>
          <input
            id="numberOfPeople"
            name="numberOfPeople"
            type="number"
            min="1"
            value={formData.numberOfPeople}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
          {fieldErrors.numberOfPeople && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.numberOfPeople}</p>
          )}
        </div>

        <div>
          <label htmlFor="numberOfChildren" className="block text-sm font-medium text-gray-700">
            Number of Children
          </label>
          <input
            id="numberOfChildren"
            name="numberOfChildren"
            type="number"
            min="0"
            value={formData.numberOfChildren}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
          {fieldErrors.numberOfChildren && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.numberOfChildren}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="hotelCategory" className="block text-sm font-medium text-gray-700">
          Hotel Category
        </label>
        <select
          id="hotelCategory"
          name="hotelCategory"
          value={formData.hotelCategory}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          {HOTEL_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {fieldErrors.hotelCategory && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.hotelCategory}</p>
        )}
      </div>

      {status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {statusMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting…" : "Submit Enquiry"}
      </button>
    </form>
  );
}
