import type { Metadata } from "next";
import HeroBodyMap from "@/components/home/HeroBodyMap";
import TrustBar from "@/components/home/TrustBar";
import HowItWorks from "@/components/home/HowItWorks";
import SpineSpecialty from "@/components/home/SpineSpecialty";
import Orthopedics from "@/components/home/Orthopedics";
import ConditionsBodyMap from "@/components/home/ConditionsBodyMap";
import AboutDoctor from "@/components/home/AboutDoctor";
import GoogleReviews from "@/components/home/GoogleReviews";
import InsuranceBar from "@/components/home/InsuranceBar";
import Locations from "@/components/home/Locations";
import { getHomeContent } from "@/lib/i18n/pages/home";
import { buildAlternates } from "@/lib/i18n/alternates";

export const metadata: Metadata = {
  ...getHomeContent("es").metadata,
  alternates: buildAlternates("/", "es"),
};

export default function HomePage() {
  return (
    <>
      <HeroBodyMap locale="es" />
      <TrustBar locale="es" />
      <AboutDoctor locale="es" />
      <GoogleReviews locale="es" />
      <ConditionsBodyMap locale="es" />
      <SpineSpecialty locale="es" />
      <Orthopedics locale="es" />
      <HowItWorks locale="es" />
      <InsuranceBar locale="es" />
      <Locations locale="es" />
    </>
  );
}
