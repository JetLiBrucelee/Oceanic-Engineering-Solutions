import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MapPin, Briefcase, Clock } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const openRoles = [
  {
    title: "Senior Subsea Engineer",
    location: "Houston, TX",
    type: "Full Time",
    level: "Senior",
    description: "Lead the engineering design of complex subsea production systems including manifolds, flowlines, and control umbilicals. Requires 10 plus years of subsea engineering experience and PE license.",
  },
  {
    title: "ROV Pilot Supervisor",
    location: "Aberdeen, Scotland",
    type: "Full Time",
    level: "Senior",
    description: "Supervise and mentor a team of ROV pilots operating work class systems in the North Sea. Manage offshore operations planning and liaise directly with client representatives on deck.",
  },
  {
    title: "Pipeline Integrity Engineer",
    location: "Fairbanks, AK",
    type: "Full Time",
    level: "Mid Level",
    description: "Conduct risk based inspection planning and assessment for Arctic pipeline infrastructure. Experience with inline inspection technologies, corrosion modeling, and fitness for service assessments required.",
  },
  {
    title: "Offshore Project Manager",
    location: "New York, NY",
    type: "Full Time",
    level: "Senior",
    description: "Manage multidisciplinary offshore construction and installation projects from contract award through closeout. Minimum 12 years of offshore project management experience required with a strong financial controls background.",
  },
  {
    title: "Marine Survey Specialist",
    location: "Gulf of Mexico",
    type: "Contract Rotation",
    level: "Mid Level",
    description: "Operate and process data from multibeam sonar, sub bottom profiler, and side scan sonar systems in support of offshore survey campaigns. Rotation schedule 4 weeks on, 4 weeks off.",
  },
  {
    title: "Structural Integrity Analyst",
    location: "New York, NY",
    type: "Full Time",
    level: "Mid Level",
    description: "Perform structural analysis and fatigue assessment of offshore platforms and subsea structures using FEA software. Strong background in API RP 2A and ISO 19902 standards required.",
  },
];

const benefits = [
  { title: "Competitive Compensation", description: "Market leading base salaries benchmarked annually against the global offshore engineering sector, plus performance bonuses." },
  { title: "Health and Wellbeing", description: "Comprehensive medical, dental, and vision coverage for you and your family from day one of employment." },
  { title: "Global Mobility", description: "Opportunities to work across our international operations in North America, Europe, Asia Pacific, and beyond." },
  { title: "Career Development", description: "Structured professional development programs, funded chartership support, and clear promotion pathways at every level." },
  { title: "Retirement Planning", description: "Generous 401K matching program plus access to independent financial planning resources." },
  { title: "Team Culture", description: "A culture built on trust, expertise, and shared purpose. We hire the best and give them the autonomy to perform." },
];

const culturePoints = [
  "We expect every team member to operate with absolute professional integrity, on and offshore.",
  "We invest in the development of our people because their growth directly drives our capability.",
  "We celebrate engineering excellence. The best solution wins, regardless of who proposed it.",
  "We hold safety as the non negotiable foundation of everything we do, not a priority that competes with others.",
];

export default function CareersPage() {
  const { ceo_name } = useSiteSettings();
  return (
    <main className="bg-white min-h-screen text-gray-900 font-sans">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 bg-[#00263E] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 40% 60%, #0097A9, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Join Our Ranks</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Forge Your Legacy
            </h1>
            <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
            <p className="text-gray-300 text-xl font-light max-w-2xl leading-relaxed">
              We are always seeking exceptional engineers, operators, and technical specialists to join our team. Build infrastructure that defines the modern era.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">How We Work</p>
              <h2 className="text-[#00263E] font-serif text-4xl font-bold tracking-tight mb-4">Our Culture</h2>
              <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Glacier Point Engineering is built on the principle that exceptional people, given the right environment and the right challenges, will produce extraordinary results. We do not micromanage talent. We identify it, develop it, and then get out of its way.
              </p>
              <ul className="space-y-5">
                {culturePoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1.5 w-2 h-2 bg-[#0097A9] flex-shrink-0" />
                    <p className="text-gray-700 leading-relaxed">{point}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[520px] overflow-hidden shadow-xl">
              <img src="/dn-offshore.webp" alt="Team at Work" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00263E]/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-white font-serif text-2xl font-bold">"We hire engineers who want to solve problems nobody else can."</p>
                <p className="text-[#0097A9] text-sm font-bold mt-2">{ceo_name}, CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16">
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Current Openings</p>
            <h2 className="text-[#00263E] font-serif text-4xl font-bold tracking-tight mb-4">Open Positions</h2>
            <div className="h-1 w-20 bg-[#0097A9]"></div>
          </div>
          <div className="space-y-6">
            {openRoles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white border border-gray-100 p-8 hover:shadow-lg transition-shadow group"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-[#00263E] font-bold text-xl group-hover:text-[#0097A9] transition-colors">{role.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 mt-2">
                      <span className="flex items-center gap-1.5 text-gray-500 text-sm">
                        <MapPin size={14} className="text-[#0097A9]" /> {role.location}
                      </span>
                      <span className="flex items-center gap-1.5 text-gray-500 text-sm">
                        <Clock size={14} className="text-[#0097A9]" /> {role.type}
                      </span>
                      <span className="flex items-center gap-1.5 text-gray-500 text-sm">
                        <Briefcase size={14} className="text-[#0097A9]" /> {role.level}
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="flex-shrink-0 bg-[#00263E] hover:bg-[#0097A9] text-white px-6 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                  >
                    Apply Now
                  </Link>
                </div>
                <p className="text-gray-600 leading-relaxed">{role.description}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-gray-500 text-sm">
            Do not see a perfect match? We recruit continuously. Send your CV and a brief introduction to{" "}
            <a href="mailto:support@glacierpointengineering.online" className="text-[#0097A9] hover:underline">
              support@glacierpointengineering.online
            </a>{" "}
            and we will keep you on file for upcoming opportunities.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-[#00263E]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">What We Offer</p>
            <h2 className="font-serif text-4xl font-bold text-white tracking-tight mb-4">Benefits and Compensation</h2>
            <div className="h-1 w-20 bg-[#0097A9] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border border-white/10 bg-white/5 p-8"
              >
                <h3 className="text-white font-bold text-lg mb-3">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-[#00263E] font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Apply?
          </h2>
          <p className="text-gray-600 text-lg mb-10 font-light">
            Submit your application through our contact form and a member of our talent team will be in touch within 5 business days.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
          >
            Submit Your Application
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
