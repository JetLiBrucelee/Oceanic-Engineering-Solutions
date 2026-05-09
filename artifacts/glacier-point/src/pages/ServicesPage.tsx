import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Anchor, Cpu, Compass, Droplets, Map, ShieldAlert, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Subsea Engineering",
    icon: <Droplets size={40} strokeWidth={1.5} />,
    description: "Our subsea engineering division commands the full spectrum of deep ocean structural and mechanical design. From concept through commissioning, our engineers produce solutions calibrated to withstand pressures exceeding 300 bar, corrosive saltwater environments, and unpredictable seabed conditions.",
    capabilities: [
      "Subsea production system design and integration",
      "Riser and flowline engineering",
      "Wellhead and manifold structural analysis",
      "Deepwater foundation and anchor design",
      "Pressure vessel and containment engineering",
    ],
  },
  {
    title: "Remotely Operated Vehicles",
    icon: <Cpu size={40} strokeWidth={1.5} />,
    description: "We operate one of the most advanced ROV fleets in the industry. From work class vehicles capable of operating beyond 3,000 meters to ultra compact observation class units, our teams deliver inspection, maintenance, and construction support with real time precision across all offshore environments.",
    capabilities: [
      "Work class ROV deployment and supervision",
      "Subsea construction and intervention support",
      "Pipeline and riser inspection programs",
      "Emergency response and salvage operations",
      "Autonomous underwater vehicle integration",
    ],
  },
  {
    title: "Asset Integrity Management",
    icon: <ShieldAlert size={40} strokeWidth={1.5} />,
    description: "Protecting the long term viability of offshore assets requires a systematic and data driven approach to integrity management. Our programs combine advanced non destructive testing, real time structural monitoring, and predictive analytics to extend asset lifespan and prevent unplanned downtime.",
    capabilities: [
      "Structural health monitoring systems",
      "Corrosion inhibition and cathodic protection",
      "Non destructive examination and testing",
      "Risk based inspection planning",
      "Life extension feasibility assessments",
    ],
  },
  {
    title: "Offshore Project Management",
    icon: <Anchor size={40} strokeWidth={1.5} />,
    description: "Complex offshore projects demand a command level approach to planning, execution, and control. Our project management professionals bring military precision and engineering depth to every engagement, maintaining schedule integrity while managing multinational contractor relationships across multiple time zones.",
    capabilities: [
      "EPCI contract management and oversight",
      "Marine logistics and vessel coordination",
      "HSE management systems implementation",
      "Regulatory compliance and permitting",
      "Budget control and earned value management",
    ],
  },
  {
    title: "Pipeline Services",
    icon: <Compass size={40} strokeWidth={1.5} />,
    description: "From initial route survey through final commissioning, our pipeline division delivers end to end solutions for subsea energy transportation. We specialize in demanding installation environments including Arctic ice zones, ultra deep water corridors, and high pressure reservoir conditions.",
    capabilities: [
      "Rigid and flexible pipeline installation",
      "Pipeline route survey and geohazard assessment",
      "Inline inspection and pigging operations",
      "Tie in and hot tap execution",
      "Decommissioning and pipeline abandonment",
    ],
  },
  {
    title: "Marine Survey",
    icon: <Map size={40} strokeWidth={1.5} />,
    description: "Accurate subsea site characterization is the foundation of every successful offshore project. Our marine survey teams deploy cutting edge acoustic, optical, and geophysical technology to produce the highest fidelity seabed and structural datasets available in the industry.",
    capabilities: [
      "Multibeam bathymetric survey",
      "Sub bottom profiling and geotechnical sampling",
      "Metrology and as built survey",
      "Environmental baseline studies",
      "Structural and pipeline condition survey",
    ],
  },
];

const processSteps = [
  { step: "01", title: "Technical Assessment", description: "Our engineering leads conduct a comprehensive review of your operational requirements, environmental conditions, and project constraints." },
  { step: "02", title: "Solution Design", description: "We develop a detailed engineering solution with full technical documentation, risk register, and execution timeline." },
  { step: "03", title: "Mobilization", description: "Our global logistics network deploys equipment and specialist crews to your operating area within agreed timelines." },
  { step: "04", title: "Execution", description: "Operations are carried out under continuous technical oversight with real time reporting and transparent progress tracking." },
  { step: "05", title: "Verification", description: "All deliverables are subject to independent quality assurance and client review before project handover and close out." },
];

export default function ServicesPage() {
  return (
    <main className="bg-white min-h-screen text-gray-900 font-sans">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 bg-[#00263E] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 70% 50%, #0097A9, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">What We Deliver</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Core Capabilities
            </h1>
            <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
            <p className="text-gray-300 text-xl font-light max-w-2xl leading-relaxed">
              Six integrated service lines engineered to address every challenge across the offshore energy lifecycle. From conceptual design to final decommissioning, we command the full scope.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-[#0097A9] mb-5">{service.icon}</div>
                  <h2 className="text-[#00263E] font-serif text-3xl font-bold mb-5">{service.title}</h2>
                  <div className="h-1 w-16 bg-[#0097A9] mb-6"></div>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">{service.description}</p>
                  <Link
                    href="/contact"
                    className="inline-block bg-[#00263E] hover:bg-[#0097A9] text-white px-8 py-3 font-bold uppercase tracking-wider text-sm transition-colors"
                  >
                    Discuss This Service
                  </Link>
                </div>
                <div className={`bg-[#F8FAFC] p-8 border-l-4 border-[#0097A9] ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="text-[#00263E] font-bold uppercase tracking-widest text-xs mb-6">Key Capabilities</h3>
                  <ul className="space-y-4">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-3">
                        <CheckCircle size={18} className="text-[#0097A9] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 leading-snug">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-[#00263E]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">How We Work</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">Our Delivery Process</h2>
            <div className="h-1 w-20 bg-[#0097A9] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-[#0097A9] font-serif text-5xl font-bold mb-4 opacity-60">{step.step}</div>
                <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wide">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-[#00263E] font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Discuss Your Project?
          </h2>
          <p className="text-gray-600 text-lg mb-10 font-light">
            Our technical leads are available to assess your requirements and propose a tailored solution.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
