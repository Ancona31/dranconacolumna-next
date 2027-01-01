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
  ...getHomeContent("en").metadata,
  alternates: buildAlternates("/", "en"),
};

export default function EnHomePage() {
  return (
    <>
      <HeroBodyMap locale="en" />
      <TrustBar locale="en" />
      <AboutDoctor locale="en" />
      <GoogleReviews locale="en" />
      <ConditionsBodyMap locale="en" />
      <SpineSpecialty locale="en" />
      <Orthopedics locale="en" />
      <HowItWorks locale="en" />
      <InsuranceBar locale="en" />
      <Locations locale="en" />
    </>
  );
}
