import Hero from "@/components/Hero";
import DestinationSection from "@/components/DestinationSection";
import CTASection from "@/components/CTASection";
import { indiaDestinations, internationalDestinations } from "@/data/destinations";

export const metadata = {
  title: "Travel Unbounded | Experiential Travel Experts",
  description:
    "India's most trusted experiential travel experts. Explore curated journeys across India and international destinations, from Kerala to Iceland.",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <DestinationSection
        title="India Destinations"
        subtitle="Handpicked journeys across India's most iconic landscapes."
        destinations={indiaDestinations}
      />

      <DestinationSection
        title="International Destinations"
        subtitle="Curated experiences beyond borders, for the traveller who wants more."
        destinations={internationalDestinations}
      />

      <CTASection />
    </>
  );
}
