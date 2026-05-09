import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Footer } from "@/components/Footer";
import { Anchor, Cpu, Compass, Droplets, Map, ShieldAlert, ArrowRight } from "lucide-react";

const servicesTeasers = [
  { title: "Subsea Engineering", description: "Advanced structural and mechanical engineering for deep ocean environments.", icon: <Droplets size={28} strokeWidth={1.5} /> },
  { title: "Remotely Operated Vehicles", description: "Sophisticated ROV fleets for inspection, maintenance and repair in inaccessible waters.", icon: <Cpu size={28} strokeWidth={1.5} /> },
  { title: "Asset Integrity Management", description: "Predictive maintenance protocols to extend the lifespan of critical offshore infrastructure.", icon: <ShieldAlert size={28} strokeWidth={1.5} /> },
  { title: "Offshore Project Management", description: "End to end lifecycle execution for complex maritime operations worldwide.", icon: <Anchor size={28} strokeWidth={1.5} /> },
  { title: "Pipeline Services", description: "Installation and inspection of subsea pipelines across global energy networks.", icon: <Compass size={28} strokeWidth={1.5} /> },
  { title: "Marine Survey", description: "High resolution geophysical site investigations using state of the art mapping technology.", icon: <Map size={28} strokeWidth={1.5} /> },
];

const projectTeasers = [
  {
    title: "Project Borealis",
    location: "North Sea",
    description: "Complete subsea tieback installation at 1,200 meters depth integrating advanced pipeline flow assurance technology.",
    image: "/offshore-rig-supply.jpg",
  },
  {
    title: "Arctic Shield",
    location: "Beaufort Sea",
    description: "Ice class structural reinforcements ensuring year round operational capability in extreme Arctic conditions.",
    image: "/deep-water.jpg",
  },
];

export default function Home() {
  return (
    <main className="bg-[#040E15] min-h-screen text-gray-900 font-sans">
      <Navbar />
      <Hero />
      <Stats />

      {/* Services Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16">
            <div>
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-3">What We Do</p>
              <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Core Capabilities
              </h2>
              <div className="h-1 w-20 bg-[#0097A9]"></div>
            </div>
            <Link
              href="/services"
              className="mt-8 md:mt-0 inline-flex items-center gap-2 text-[#0097A9] font-bold uppercase tracking-wider text-sm hover:gap-4 transition-all"
            >
              Explore All Services <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesTeasers.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group p-8 border border-gray-100 bg-gray-50 hover:bg-[#00263E] transition-colors duration-300"
              >
                <div className="text-[#0097A9] mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold text-[#00263E] group-hover:text-white mb-3 transition-colors">{service.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-300 leading-relaxed transition-colors text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-block bg-[#00263E] hover:bg-[#0097A9] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
            >
              View All Capabilities
            </Link>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Who We Are</p>
              <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Commanding the Elements
              </h2>
              <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
              <div className="space-y-5 text-gray-700 text-lg leading-relaxed font-light">
                <p>
                  Glacier Point Engineering stands at the vanguard of marine and subsea operations. Headquartered in the financial center of New York with operational hubs in Fairbanks Alaska we possess a unique duality of global strategic vision and extreme operational resilience.
                </p>
                <p>
                  For over three decades we have engineered, constructed, and maintained the infrastructure that powers the modern world. Our expertise spans deep sea pipeline networks, remotely operated autonomous vehicles, and rigorous asset integrity programs.
                </p>
              </div>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 bg-[#0097A9] text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-[#007A8A] transition-colors"
              >
                Our Story <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] w-full"
            >
              <img
                src="/dn-offshore.webp"
                alt="Offshore Operations"
                className="absolute inset-0 w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-[#0097A9] transform translate-x-4 translate-y-4 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16">
            <div>
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-3">Track Record</p>
              <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Proven Worldwide
              </h2>
              <div className="h-1 w-20 bg-[#0097A9]"></div>
            </div>
            <Link
              href="/projects"
              className="mt-8 md:mt-0 inline-flex items-center gap-2 text-[#0097A9] font-bold uppercase tracking-wider text-sm hover:gap-4 transition-all"
            >
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectTeasers.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative overflow-hidden h-[380px] bg-[#00263E]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040E15] via-[#040E15]/50 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <span className="text-[#0097A9] font-bold tracking-widest uppercase text-sm mb-2 block">{project.location}</span>
                  <h3 className="text-2xl font-serif font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-block bg-[#00263E] hover:bg-[#0097A9] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
            >
              Explore Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-[#00263E]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Next Operation?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto font-light">
            Our technical teams are standing by to assess your project requirements and deliver a precision engineered solution.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
          >
            Initiate Contact
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
