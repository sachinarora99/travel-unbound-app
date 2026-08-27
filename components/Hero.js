import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-700">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=60')] bg-cover bg-center opacity-30" />
      <div className="relative mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 sm:py-32">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">
          Travel Unbounded
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
          India&rsquo;s Most Trusted Experiential Travel Experts
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-brand-50 sm:text-lg">
          Discover journeys built around people, culture and unforgettable
          experiences &mdash; from the backwaters of Kerala to the plains of
          the Serengeti.
        </p>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-brand-700 shadow-lg transition hover:bg-sand-50"
          >
            Plan Your Trip
          </Link>
        </div>
      </div>
    </section>
  );
}
