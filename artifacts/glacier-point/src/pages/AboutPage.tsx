import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Team } from "@/components/Team";

const values = [
  {
    title: "Uncompromising Safety",
    description: "Every operation begins and ends with safety. Our zero harm commitment is not a target but an absolute standard that governs every decision across our global operations.",
  },
  {
    title: "Engineering Excellence",
    description: "We apply aerospace level rigor to every calculation, weld, and deployment. Mediocrity is not a product we deliver, and approximation is not a standard we accept.",
  },
  {
    title: "Environmental Stewardship",
    description: "Operating in the world's most sensitive marine ecosystems demands genuine environmental commitment. We exceed regulatory minimums as a matter of principle, not compliance.",
  },
  {
    title: "Operational Integrity",
    description: "Our clients trust us with their most critical infrastructure. We protect that trust through transparency, honest assessment, and delivery on every commitment we make.",
  },
];

const milestones = [
  { year: "1991", event: "Founded in New York as a specialist subsea engineering consultancy with a team of twelve engineers." },
  { year: "1998", event: "Established first operational hub in Fairbanks, Alaska to support emerging Arctic offshore programs." },
  { year: "2005", event: "Expanded ROV fleet to 24 vehicles and opened first international office in Aberdeen, Scotland." },
  { year: "2011", event: "Awarded landmark Gulf of Mexico deepwater pipeline integrity contract valued at $340 million." },
  { year: "2016", event: "Reached milestone of 1,000 employees across 18 countries with revenues exceeding $800 million." },
  { year: "2022", event: "Launched advanced autonomous inspection vehicle program in partnership with leading technology institutions." },
  { year: "2025", event: "Surpassed 4,200 personnel across 47 countries with operations on every inhabited continent." },
];

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen text-gray-900 font-sans">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 bg-[#00263E] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #0097A9, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Our Story</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Commanding the Elements
            </h1>
            <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
            <p className="text-gray-300 text-xl font-light max-w-2xl leading-relaxed">
              For over three decades, Glacier Point Engineering has mastered the art of operating where others cannot. This is our story.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[#00263E] font-serif text-4xl font-bold tracking-tight mb-4">
                Built on Extreme Experience
              </h2>
              <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed font-light">
                <p>
                  Glacier Point Engineering was founded in 1991 by a group of offshore engineers who had spent their careers working at the edge of what was technically possible. They saw an industry that was growing rapidly but struggling to find contractors capable of delivering in the most demanding environments.
                </p>
                <p>
                  Operating from our global headquarters in New York City with a critical operational hub in Fairbanks, Alaska, we embody a unique duality. The financial and strategic sophistication of Wall Street combined with the operational resilience born of Arctic engineering. This combination has defined our character for over thirty years.
                </p>
                <p>
                  Today Glacier Point Engineering is one of the most trusted names in offshore and subsea services worldwide. Our 4,200 engineers, technicians, and operators work across 47 countries, serving clients whose names represent the backbone of global energy production.
                </p>
                <p>
                  We do not simply operate in the ocean. We master it. Every project, every deployment, every decision is made in service of one goal: delivering engineering outcomes that our clients cannot find anywhere else.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[580px] w-full"
            >
              <img
                src="/offshore-rig-supply.jpg"
                alt="Glacier Point Engineering Operations"
                className="absolute inset-0 w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-[#0097A9] transform translate-x-4 translate-y-4 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-[#040E15]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "35+", label: "Years in Operation" },
              { value: "2,800+", label: "Projects Completed" },
              { value: "47", label: "Countries Served" },
              { value: "4,200+", label: "Team Members" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">{stat.value}</div>
                <div className="text-[#0097A9] font-bold uppercase tracking-widest text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission and Values */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">What Drives Us</p>
              <h2 className="text-[#00263E] font-serif text-4xl font-bold tracking-tight mb-4">
                Mission and Values
              </h2>
              <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
              <p className="text-gray-700 text-lg leading-relaxed font-light">
                Our mission is to engineer solutions that enable safe, efficient, and responsible development of the world's offshore resources. Every value we hold exists in service of that mission.
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 border border-gray-100 shadow-sm"
                >
                  <div className="text-[#0097A9] font-serif text-4xl font-bold mb-4 opacity-40">0{i + 1}</div>
                  <h3 className="text-[#00263E] font-bold text-lg mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-24 bg-[#00263E]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16">
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Our Journey</p>
            <h2 className="font-serif text-4xl font-bold text-white tracking-tight mb-4">Key Milestones</h2>
            <div className="h-1 w-20 bg-[#0097A9]"></div>
          </div>
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-8 pb-8 border-b border-white/10 last:border-0"
              >
                <div className="text-[#0097A9] font-serif text-2xl font-bold flex-shrink-0 w-16">{m.year}</div>
                <p className="text-gray-300 leading-relaxed">{m.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <Team />

      {/* CTA */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-[#00263E] font-serif text-3xl md:text-4xl font-bold mb-6">
            Partner with Industry Leaders
          </h2>
          <p className="text-gray-600 text-lg mb-10 font-light">
            Join the roster of global energy operators who trust Glacier Point Engineering for their most critical offshore work.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
