import { motion } from "framer-motion";

export function VideoShowcase() {
  return (
    <section className="py-24 bg-[#00263E]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">
            In the Field
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Operations at Depth
          </h2>
          <div className="h-1 w-20 bg-[#0097A9] mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
            Watch our teams execute mission critical subsea operations in some of the world's most demanding offshore environments.
          </p>
        </motion.div>

        <motion.div
          className="relative w-full aspect-video max-w-4xl mx-auto shadow-2xl"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute inset-0 ring-1 ring-[#0097A9]/30" />
          <iframe
            src="https://www.youtube-nocookie.com/embed/TQ4mGltEn9A?rel=0&modestbranding=1&color=white"
            title="Glacier Point Engineering Operations"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
