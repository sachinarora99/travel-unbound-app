import EnquiryForm from "@/components/EnquiryForm";

export const metadata = {
  title: "Plan Your Trip | Travel Unbounded",
  description:
    "Send us a booking enquiry and our travel experts will get back to you within 24 hours with a tailored itinerary.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Plan Your Trip
        </h1>
        <p className="mt-3 text-sm text-gray-600 sm:text-base">
          Share a few details about your trip and our travel experts will
          reach out within 24 hours.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-sand-100 bg-white p-6 shadow-sm sm:p-8">
        <EnquiryForm />
      </div>
    </section>
  );
}
