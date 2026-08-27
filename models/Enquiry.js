import mongoose from "mongoose";

const HOTEL_CATEGORIES = ["Standard", "Deluxe", "Luxury"];

const EnquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    countryCode: {
      type: String,
      required: true,
      trim: true,
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    dateOfTravel: {
      type: Date,
      required: true,
    },
    numberOfPeople: {
      type: Number,
      required: true,
      min: 1,
    },
    numberOfChildren: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    hotelCategory: {
      type: String,
      required: true,
      enum: HOTEL_CATEGORIES,
    },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
  }
);

// Reuse the existing compiled model in dev/hot-reload environments
// instead of recompiling it on every request.
export default mongoose.models.Enquiry ||
  mongoose.model("Enquiry", EnquirySchema);

export { HOTEL_CATEGORIES };
