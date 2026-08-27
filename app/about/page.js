import CTASection from "@/components/CTASection";

export const metadata = {
  title: "About Travel Unbounded",
  description:
    "Learn about Travel Unbounded's story, our offices in Bengaluru, Kochi and Nairobi, and why travellers trust us with their journeys.",
};

const offices = [
  {
    city: "Bengaluru",
    address: "541, 7th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru - 560008",
  },
  {
    city: "Kochi",
    address: "LR Towers, S Janatha Road, Palarivattom, Kochi - 682025",
  },
  {
    city: "Nairobi",
    address:
      "Westpark Towers, Muthithi Road, Nairobi, P.O. Box 6950, Postal Code 00100",
  },
];

const reasons = [
  {
    title: "Experiential, not transactional",
    description:
      "We design journeys around people, culture and stories rather than just checklists of sights.",
  },
  {
    title: "Local expertise",
    description:
      "With teams on the ground across India and East Africa, our itineraries are shaped by first-hand knowledge.",
  },
  {
    title: "End-to-end support",
    description:
      "From your first enquiry to the last day of your trip, a dedicated travel expert is with you at every step.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-700 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">About Travel Unbounded</h1>
          <p className="mt-4 text-brand-50">
            We build journeys around people, culture and unforgettable
            experiences &mdash; not just destinations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-gray-900">Our Story</h2>
        <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
          Travel Unbounded was founded on a simple idea: travel should be
          experiential, not transactional. What started as a small team
          planning trips for friends and family has grown into a company
          trusted by travellers across India and beyond, curating journeys
          that go deeper than the usual tourist trail &mdash; from the
          backwaters of Kerala to the plains of the Serengeti.
        </p>
      </section>

      <section className="bg-sand-50 py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900">Our Locations</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {offices.map((office) => (
              <div
                key={office.city}
                className="rounded-2xl border border-sand-100 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-brand-700">
                  {office.city}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-gray-900">Why Choose Us</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="rounded-2xl border border-sand-100 p-6">
              <h3 className="text-base font-semibold text-gray-900">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
