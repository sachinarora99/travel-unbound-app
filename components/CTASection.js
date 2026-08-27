import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-sand-50">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Ready to plan your next journey?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-600 sm:text-base">
          Tell us where you want to go and our travel experts will get back
          to you within 24 hours with a tailored itinerary.
        </p>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-brand-600 px-8 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-700"
          >
            Send an Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
