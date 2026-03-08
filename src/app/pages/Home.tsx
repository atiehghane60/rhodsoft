import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { Projects } from "../components/Projects";
import { Testimonials } from "../components/Testimonials";
import { Booking } from "../components/Booking";

export function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <Testimonials />
      <Booking />
    </>
  );
}