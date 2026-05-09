import { motion } from "framer-motion";

const industries = [
  "Oil and Gas",
  "Renewable Energy",
  "Defense and Government",
  "Marine and Maritime",
];

const differentiators = [
  {
    title: "Uncompromising Precision",
    description: "Every calculation every weld and every deployment is executed with aerospace level exactitude.",
  },
  {
    title: "Extreme Environment Mastery",
    description: "Built on Arctic resilience we operate comfortably where others cannot survive.",
  },
  {
    title: "Integrated Lifecycle Solutions",
    description: "From conceptual engineering to late life decommissioning we provide unified command over complex assets.",
  },
];

export function IndustriesWhy() {
  return (
    <>
      <section id="industries" className="py-24 bg-[#00263E] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Sectors We Serve
            </h2>
            <div className="h-1 w-20 bg-[#0097A9] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <motion.div
                key={ind}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-[#0097A9]/30 bg-white/5 p-10 flex items-center justify-center text-center hover:bg-[#0097A9]/20 transition-colors cursor-default"
              >
                <span className="font-bold tracking-wide text-lg">{ind}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-[#00263E] font-serif text-4xl font-bold tracking-tight mb-4">
                The Glacier Point Advantage
              </h2>
              <div className="h-1 w-20 bg-[#0097A9]"></div>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              {differentiators.map((diff, i) => (
                <div key={i}>
                  <div className="text-[#0097A9] font-serif text-5xl font-bold mb-4 opacity-50">
                    0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#00263E] mb-3">{diff.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{diff.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="careers" className="py-32 bg-[#040E15] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0097A9] via-transparent to-transparent"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
            Forge Your Legacy
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-light">
            We are always seeking exceptional engineers operators and visionaries to join our ranks. Build infrastructure that defines the modern era.
          </p>
          <a
            href="#contact"
            className="inline-block bg-[#0097A9] hover:bg-[#007A8A] text-white px-10 py-4 font-bold tracking-wider uppercase transition-colors"
            data-testid="careers-cta"
          >
            View Opportunities
          </a>
        </div>
      </section>
    </>
  );
}
