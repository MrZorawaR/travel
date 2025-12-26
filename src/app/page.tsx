import { Hero } from "@/components/sections/Hero";
import { TripOverview } from "@/components/sections/TripOverview";
import { Itinerary } from "@/components/sections/Itinerary";
import { Accommodation } from "@/components/sections/Accommodation";
import { Pricing } from "@/components/sections/Pricing";
import { PaymentDetails } from "@/components/sections/PaymentDetails";
import { Inclusions } from "@/components/sections/Inclusions";
import { Terms } from "@/components/sections/Terms";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TripOverview />
      <Itinerary />
      <Accommodation />
      <Pricing />
      <PaymentDetails />
      <Inclusions />
      <Terms />
      <Testimonials />
      <Contact />
    </>
  );
}
