import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";
import { validateEnquiry } from "@/lib/validateEnquiry";

// POST /api/enquiry
// Flow: parse JSON -> validate & normalize -> connect to DB -> save -> respond
export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  // Never trust the client. Re-run full validation on the server even
  // though the form already validated this data.
  const { valid, errors, data } = validateEnquiry(body);

  if (!valid) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid enquiry data.",
        errors,
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();

    const enquiry = await Enquiry.create({
      fullName: data.fullName,
      countryCode: data.countryCode,
      contactNumber: data.contactNumber,
      email: data.email,
      dateOfTravel: new Date(data.dateOfTravel),
      numberOfPeople: data.numberOfPeople,
      numberOfChildren: data.numberOfChildren,
      hotelCategory: data.hotelCategory,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        id: enquiry._id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to save enquiry:", err);
    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}

// Any method other than POST is not supported on this route.
export async function GET() {
  return NextResponse.json(
    { success: false, message: "Method not allowed." },
    { status: 405 }
  );
}
