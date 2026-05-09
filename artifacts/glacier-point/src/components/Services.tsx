import { motion } from "framer-motion";
import { Anchor, Cpu, Compass, Droplets, Map, ShieldAlert } from "lucide-react";

const services = [
  {
    title: "Subsea Engineering",
    description: "Advanced structural and mechanical engineering for deep ocean environments ensuring maximum reliability under extreme pressure.",
    icon: <Droplets size={32} strokeWidth={1.5} />,
  },
  {
    title: "Remotely Operated Vehicles",
    description: "Deployment and operation of sophisticated ROV fleets for inspection maintenance and repair in inaccessible waters.",
    icon: <Cpu size={32} strokeWidth={1.5} />,
  },
  {
    title: "Asset Integrity Management",
    description: "Comprehensive structural monitoring and predictive maintenance protocols to extend the lifespan of critical offshore infrastructure.",
    icon: <ShieldAlert size={32} strokeWidth={1.5} />,
  },
  {
    title: "Offshore Project Management",
    description: "End to end lifecycle execution for complex maritime operations combining logistical precision with technical excellence.",
    icon: <Anchor size={32} strokeWidth={1.5} />,
  },
  {
    title: "Pipeline Services",
    description: "Installation stabilization and inspection of subsea pipelines ensuring secure energy transition across global networks.",
    icon: <Compass size={32} strokeWidth={1.5} />,
  },
  {
    title: "Marine Survey",
    description: "High resolution geophysical and geotechnical site investigations utilizing state of the art sensory and mapping technology.",
    icon: <Map size={32} strokeWidth={1.5} />,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Core Capabilities
          </h2>
          <div className="h-1 w-20 bg-[#0097A9]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 border border-gray-100 bg-gray-50 hover:bg-[#00263E] transition-colors duration-300"
            >
              <div className="text-[#0097A9] group-hover:text-[#0097A9] mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#00263E] group-hover:text-white mb-4 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 group-hover:text-gray-300 leading-relaxed transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
