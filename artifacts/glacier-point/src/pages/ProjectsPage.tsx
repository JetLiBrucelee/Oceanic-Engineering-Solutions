import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Globe } from "@/components/Globe";

const projects = [
  {
    title: "Project Borealis",
    location: "North Sea, UK",
    scope: "Subsea Tieback Installation",
    year: "2023",
    value: "$280M",
    description: "Complete subsea tieback installation at 1,200 meters water depth, integrating advanced pipeline flow assurance technology and a new manifold system connecting three satellite wells to an existing FPSO vessel. The project was executed in 14 months without a single lost time incident.",
    image: "/offshore-rig-supply.jpg",
    highlights: ["1,200m water depth", "3 satellite well connections", "Zero LTIs across 14 months", "Advanced flow assurance system"],
  },
  {
    title: "Leviathan Array",
    location: "Gulf of Mexico, USA",
    scope: "ROV Inspection Program",
    year: "2022",
    value: "$95M",
    description: "Continuous structural inspection of five deepwater drilling platforms using a coordinated fleet of eight autonomous ROV units. The program reduced inspection cycle time by 40 percent compared to traditional methods while increasing coverage from 70 to 99 percent of all critical structural nodes.",
    image: "/deep-water.jpg",
    highlights: ["8 autonomous ROV units", "5 deepwater platforms", "40% reduction in cycle time", "99% structural node coverage"],
  },
  {
    title: "Arctic Shield",
    location: "Beaufort Sea, Alaska",
    scope: "Structural Winterization",
    year: "2023",
    value: "$145M",
    description: "Ice class structural reinforcements and full winterization of critical marine production assets to ensure uninterrupted year round operational capability in conditions reaching minus 40 degrees Celsius. Our Arctic operations team deployed from our Fairbanks hub, bringing unmatched cold climate expertise.",
    image: "/dn-offshore.webp",
    highlights: ["Minus 40°C operating conditions", "Year round production continuity", "Fairbanks hub deployment", "Ice class certification achieved"],
  },
  {
    title: "Pacific Meridian",
    location: "South China Sea",
    scope: "Marine Survey",
    year: "2022",
    value: "$38M",
    description: "Comprehensive geotechnical marine survey mapping over 5,000 square kilometers of seabed for renewable offshore wind energy infrastructure routing. The survey utilized next generation multibeam sonar and autonomous underwater vehicles to produce centimeter level bathymetric data in record time.",
    image: "/offshore-rig-supply.jpg",
    highlights: ["5,000+ sq km surveyed", "Renewable energy focus", "Centimeter level accuracy", "AUV technology deployed"],
  },
  {
    title: "Caledonian Pipeline",
    location: "North Atlantic",
    scope: "Pipeline Installation",
    year: "2021",
    value: "$420M",
    description: "Installation of 380 kilometers of 24 inch subsea natural gas pipeline across a challenging seabed with variable geology, strong currents, and water depths ranging from 150 to 900 meters. Delivered on time and 3 percent under budget with full regulatory compliance across three national jurisdictions.",
    image: "/deep-water.jpg",
    highlights: ["380km of 24 inch pipeline", "Variable depth 150 to 900m", "3 national jurisdictions", "Delivered under budget"],
  },
  {
    title: "Southeast Asia Network",
    location: "Timor Sea",
    scope: "Asset Integrity Program",
    year: "2024",
    value: "$67M",
    description: "Ongoing asset integrity management program for a network of six fixed offshore platforms operating beyond their original design life. Our comprehensive inspection, repair, and life extension program has secured continued safe operation for an additional 15 years while reducing annual maintenance costs by 22 percent.",
    image: "/dn-offshore.webp",
    highlights: ["6 platforms life extended", "15 years additional operation", "22% maintenance cost reduction", "Full regulatory recertification"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="bg-white min-h-screen text-gray-900 font-sans">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 bg-[#00263E] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 60% 40%, #0097A9, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Track Record</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Proven Worldwide
            </h1>
            <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
            <p className="text-gray-300 text-xl font-light max-w-2xl leading-relaxed">
              A selection of landmark projects demonstrating engineering supremacy across the global maritime sector. Each project a testament to what becomes possible when precision meets determination.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="space-y-20">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pb-20 border-b border-gray-100 last:border-0"
              >
                <div className={`relative h-[400px] overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040E15]/60 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-[#0097A9] text-white text-xs font-bold px-3 py-1 uppercase tracking-wide">{project.scope}</span>
                    <span className="bg-[#00263E] text-white text-xs font-bold px-3 py-1">{project.year}</span>
                  </div>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="text-[#0097A9] font-bold uppercase tracking-widest text-xs mb-3">{project.location}</p>
                  <h2 className="text-[#00263E] font-serif text-3xl font-bold mb-2">{project.title}</h2>
                  <p className="text-gray-400 text-sm font-bold mb-5">Contract Value: {project.value}</p>
                  <div className="h-1 w-16 bg-[#0097A9] mb-6"></div>
                  <p className="text-gray-600 leading-relaxed mb-8">{project.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {project.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#0097A9] flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Globe Section */}
      <Globe />

      {/* CTA */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-[#00263E] font-serif text-3xl md:text-4xl font-bold mb-6">
            Your Project Belongs on This List
          </h2>
          <p className="text-gray-600 text-lg mb-10 font-light">
            Bring your most complex offshore challenge to the team that has solved them before. Let us build something remarkable together.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
          >
            Discuss Your Project
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
