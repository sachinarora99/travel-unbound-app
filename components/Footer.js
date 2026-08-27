import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-sand-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">Travel Unbounded</h3>
          <p className="mt-3 text-sm text-sand-100/80">
            Experiential journeys built around people, culture and
            unforgettable memories.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Company
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Plan Your Trip
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Our Offices
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-sand-100/80">
            <li>Bengaluru &mdash; Indiranagar</li>
            <li>Kochi &mdash; Palarivattom</li>
            <li>Nairobi &mdash; Westlands</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-sand-100/60">
        © {new Date().getFullYear()} Travel Unbounded. All rights reserved.
      </div>
    </footer>
  );
}
