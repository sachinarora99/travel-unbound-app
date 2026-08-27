// Shared validation rules used by BOTH the client form and the
// /api/enquiry route. Client-side validation is for UX; this module
// is what actually gets re-run on the server so it can never be
// bypassed by calling the API directly.

export const HOTEL_CATEGORIES = ["Standard", "Deluxe", "Luxury"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9]{6,14}$/;
const COUNTRY_CODE_REGEX = /^\+[0-9]{1,4}$/;

/**
 * Validates and normalizes a raw enquiry payload.
 * Returns { valid: boolean, errors: { field: message }, data: normalizedData }
 */
export function validateEnquiry(input = {}) {
  const errors = {};

  const fullName = typeof input.fullName === "string" ? input.fullName.trim() : "";
  const countryCode = typeof input.countryCode === "string" ? input.countryCode.trim() : "";
  const contactNumber = typeof input.contactNumber === "string" ? input.contactNumber.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const dateOfTravel = typeof input.dateOfTravel === "string" ? input.dateOfTravel.trim() : "";
  const hotelCategory = typeof input.hotelCategory === "string" ? input.hotelCategory.trim() : "";

  const numberOfPeople = Number(input.numberOfPeople);
  const numberOfChildren =
    input.numberOfChildren === "" || input.numberOfChildren === undefined || input.numberOfChildren === null
      ? 0
      : Number(input.numberOfChildren);

  if (!fullName) {
    errors.fullName = "Full name is required.";
  }

  if (!countryCode) {
    errors.countryCode = "Country code is required.";
  } else if (!COUNTRY_CODE_REGEX.test(countryCode)) {
    errors.countryCode = "Enter a valid country code, e.g. +91.";
  }

  if (!contactNumber) {
    errors.contactNumber = "Contact number is required.";
  } else if (!PHONE_REGEX.test(contactNumber)) {
    errors.contactNumber = "Enter a valid phone number (digits only, 6-14 digits).";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!dateOfTravel) {
    errors.dateOfTravel = "Date of travel is required.";
  } else {
    const travelDate = new Date(dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(travelDate.getTime())) {
      errors.dateOfTravel = "Enter a valid date.";
    } else if (travelDate < today) {
      errors.dateOfTravel = "Travel date cannot be in the past.";
    } else if (travelDate.getTime() === today.getTime()) {
      // today counts as not-in-the-future; require strictly future date
      errors.dateOfTravel = "Travel date must be a future date.";
    }
  }

  if (!Number.isFinite(numberOfPeople) || numberOfPeople < 1) {
    errors.numberOfPeople = "Number of people must be at least 1.";
  }

  if (!Number.isFinite(numberOfChildren) || numberOfChildren < 0) {
    errors.numberOfChildren = "Number of children cannot be negative.";
  }

  if (!hotelCategory) {
    errors.hotelCategory = "Hotel category is required.";
  } else if (!HOTEL_CATEGORIES.includes(hotelCategory)) {
    errors.hotelCategory = "Hotel category must be Standard, Deluxe or Luxury.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      fullName,
      countryCode,
      contactNumber,
      email,
      dateOfTravel,
      numberOfPeople,
      numberOfChildren,
      hotelCategory,
    },
  };
}
