import vessel2 from "@assets/vessel2.jpg";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Commanding the Elements
              </h2>
              <div className="h-1 w-20 bg-[#0097A9]"></div>
            </div>
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed font-light">
              <p>
                Glacier Point Engineering stands at the vanguard of marine and subsea operations. Headquartered in the financial center of New York with operational hubs in the unforgiving environment of Fairbanks Alaska we possess a unique duality of global strategic vision and extreme operational resilience.
              </p>
              <p>
                For over three decades we have engineered constructed and maintained the infrastructure that powers the modern world. Our expertise spans deep sea pipeline networks remotely operated autonomous vehicles and rigorous asset integrity programs designed for the harshest conditions on Earth.
              </p>
              <p>
                We do not simply operate in the ocean we master it. Our commitment to safety innovation and environmental stewardship drives every decision ensuring that the complex challenges of today become the routine achievements of tomorrow.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full"
          >
            <img
              src={vessel2}
              alt="Offshore Vessel Aerial"
              className="absolute inset-0 w-full h-full object-cover shadow-2xl"
            />
            <div className="absolute inset-0 border-2 border-[#0097A9] transform translate-x-4 translate-y-4 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
