import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const industries = [
  {
    title: "Oil and Gas",
    subtitle: "Upstream, Midstream, and Downstream",
    description: "The oil and gas industry remains the cornerstone of our business and the environment in which we have built our deepest expertise. We support exploration and production operators across the full asset lifecycle, from pre drill site surveys and wellhead installation through production support, integrity management, and eventual decommissioning.",
    details: [
      "Deepwater and ultra deepwater development support",
      "Subsea production system engineering and installation",
      "Pipeline transportation infrastructure",
      "Floating production storage and offloading vessel support",
      "Platform structural life extension programs",
      "Decommissioning planning and execution",
    ],
    image: "/offshore-rig-supply.jpg",
  },
  {
    title: "Renewable Energy",
    subtitle: "Offshore Wind and Tidal",
    description: "The energy transition is reshaping the offshore industry, and Glacier Point Engineering is positioned at the forefront of this transformation. Our subsea, survey, and marine engineering expertise translates directly into the needs of offshore wind developers, tidal energy operators, and marine cable installation projects.",
    details: [
      "Offshore wind foundation design and installation support",
      "Inter array and export cable route surveys",
      "Scour protection and seabed stabilization",
      "Substation installation and commissioning support",
      "Tidal turbine subsea infrastructure",
      "Operations and maintenance contract support",
    ],
    image: "/deep-water.jpg",
  },
  {
    title: "Defense and Government",
    subtitle: "Naval and Strategic Infrastructure",
    description: "We bring the same engineering rigor and operational discipline that the energy sector demands to defense and government marine infrastructure programs. Our work includes port and harbor infrastructure, naval base support facilities, strategic undersea cable programs, and classified subsea sensing systems.",
    details: [
      "Naval harbor and dry dock infrastructure",
      "Strategic undersea cable survey and protection",
      "Classified subsea sensing system support",
      "Coast guard and maritime authority contracts",
      "Marine environmental monitoring programs",
      "Emergency subsea response and salvage",
    ],
    image: "/dn-offshore.webp",
  },
  {
    title: "Marine and Maritime",
    subtitle: "Commercial Shipping and Port Infrastructure",
    description: "Commercial shipping and port operations represent a growing part of our global portfolio. We support port authorities, ship operators, and maritime infrastructure developers with structural engineering, subsea survey, and marine operations expertise applicable to harbors, dry docks, breakwaters, and submarine utility corridors.",
    details: [
      "Port and harbor structural assessment",
      "Breakwater and sea wall engineering",
      "Submarine utility corridor survey and protection",
      "Vessel salvage and underwater recovery",
      "Commercial dive and remotely operated vehicle support",
      "Environmental impact assessment and mitigation",
    ],
    image: "/offshore-rig-supply.jpg",
  },
];

const differentiators = [
  {
    title: "Uncompromising Precision",
    description: "Every calculation, every weld, and every deployment is executed with aerospace level exactitude. We do not accept workarounds or approximations on critical infrastructure.",
  },
  {
    title: "Extreme Environment Mastery",
    description: "Built on Arctic resilience and deepwater experience, we operate confidently where others cannot. Our Fairbanks hub and global deployment capability set us apart.",
  },
  {
    title: "Integrated Lifecycle Solutions",
    description: "From conceptual engineering to late life decommissioning, we provide unified command over complex asset programs, eliminating the coordination risk of multiple contractors.",
  },
  {
    title: "Global Reach, Local Knowledge",
    description: "Forty seven countries of operational experience means we understand local regulatory environments, logistical realities, and cultural dynamics that determine project success.",
  },
  {
    title: "Safety Without Compromise",
    description: "Our zero harm record across 35 years of operations is not an aspiration. It is the product of a safety management culture embedded in every individual on every team.",
  },
  {
    title: "Technology Leadership",
    description: "We invest continuously in developing proprietary inspection, survey, and intervention technology that gives our clients capabilities unavailable from any other provider.",
  },
];

export default function IndustriesPage() {
  return (
    <main className="bg-white min-h-screen text-gray-900 font-sans">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 bg-[#00263E] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 50% 60%, #0097A9, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Sectors We Serve</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Industries
            </h1>
            <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
            <p className="text-gray-300 text-xl font-light max-w-2xl leading-relaxed">
              Our engineering capabilities are deployed across four primary sectors where marine and subsea expertise delivers transformative value.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="space-y-24">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <p className="text-[#0097A9] font-bold uppercase tracking-widest text-xs mb-2">{industry.subtitle}</p>
                  <h2 className="text-[#00263E] font-serif text-4xl font-bold mb-4">{industry.title}</h2>
                  <div className="h-1 w-16 bg-[#0097A9] mb-6"></div>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">{industry.description}</p>
                  <ul className="space-y-3">
                    {industry.details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <div className="mt-2 w-2 h-2 bg-[#0097A9] flex-shrink-0" />
                        <span className="text-gray-700">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`relative h-[420px] overflow-hidden shadow-xl ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <img src={industry.image} alt={industry.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00263E]/40 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-[#0097A9] text-white text-sm font-bold px-4 py-2 uppercase tracking-wide">{industry.title}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Glacier Point Advantage */}
      <section className="py-24 bg-[#040E15]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              The Glacier Point Advantage
            </h2>
            <div className="h-1 w-20 bg-[#0097A9] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((diff, i) => (
              <motion.div
                key={diff.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border border-white/10 bg-white/5 p-8 hover:bg-white/10 transition-colors"
              >
                <div className="text-[#0097A9] font-serif text-4xl font-bold mb-4 opacity-50">0{i + 1}</div>
                <h3 className="text-white font-bold text-lg mb-3">{diff.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{diff.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-[#00263E] font-serif text-3xl md:text-4xl font-bold mb-6">
            Operating in One of These Sectors?
          </h2>
          <p className="text-gray-600 text-lg mb-10 font-light">
            Let us show you what our engineering depth and global reach can deliver for your operation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
          >
            Talk to Our Team
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
