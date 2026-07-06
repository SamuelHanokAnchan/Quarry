import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/HowItWorks";
import Capabilities from "@/components/sections/Capabilities";
import ExamplePrompts from "@/components/sections/ExamplePrompts";
import Transparency from "@/components/sections/Transparency";
import WhyDifferent from "@/components/sections/WhyDifferent";
import Audience from "@/components/sections/Audience";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex-1 bg-background">
      <Nav />
      <Hero />
      <Problem />
      <HowItWorks />
      <Capabilities />
      <ExamplePrompts />
      <Transparency />
      <WhyDifferent />
      <Audience />
      <FinalCTA />
      <Footer />
    </div>
  );
}
