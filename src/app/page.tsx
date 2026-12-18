import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Films } from "@/components/home/films";
import { ThroughTheLens } from "@/components/lens/through-the-lens";
import { Services } from "@/components/home/services";
import { AboutEnquiry } from "@/components/home/about-enquiry";

import "./home.css";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <SelectedWork />
      <Films />
      <Services />
      <ThroughTheLens />
      <AboutEnquiry />
    </main>
  );
}

