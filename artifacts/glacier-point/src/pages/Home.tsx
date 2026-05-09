import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { VideoShowcase } from "@/components/VideoShowcase";
import { IndustriesWhy } from "@/components/IndustriesWhy";
import { Team } from "@/components/Team";
import { Globe } from "@/components/Globe";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#040E15] min-h-screen text-gray-900 font-sans">
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <About />
      <Projects />
      <VideoShowcase />
      <IndustriesWhy />
      <Globe />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}
