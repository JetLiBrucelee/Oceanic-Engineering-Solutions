import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import vessel1 from "@assets/vessel1.jpg";
import rigRun from "@assets/rig-run.webp";
import oceaneeringBanner from "@assets/oceaneering-banner.png";

const images = [vessel1, rigRun, oceaneeringBanner];

function GeometricOrb() {
  return (
    <div className="absolute right-0 top-0 w-full h-full pointer-events-none flex items-center justify-end pr-8 md:pr-24 overflow-hidden">
      <motion.div
        className="relative"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ width: 420, height: 420, opacity: 0.18 }}
      >
        <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" width="420" height="420">
          {/* Outer ring */}
          <circle cx="210" cy="210" r="200" stroke="#0097A9" strokeWidth="0.8" fill="none" />
          <circle cx="210" cy="210" r="180" stroke="#0097A9" strokeWidth="0.4" fill="none" />
          {/* Icosahedron wireframe projection */}
          <line x1="210" y1="10" x2="10" y2="160" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="210" y1="10" x2="410" y2="160" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="210" y1="10" x2="210" y2="310" stroke="#0097A9" strokeWidth="0.4" />
          <line x1="10" y1="160" x2="410" y2="160" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="10" y1="160" x2="110" y2="380" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="10" y1="160" x2="310" y2="380" stroke="#0097A9" strokeWidth="0.4" />
          <line x1="410" y1="160" x2="310" y2="380" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="410" y1="160" x2="110" y2="380" stroke="#0097A9" strokeWidth="0.4" />
          <line x1="110" y1="380" x2="310" y2="380" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="210" y1="310" x2="110" y2="380" stroke="#0097A9" strokeWidth="0.4" />
          <line x1="210" y1="310" x2="310" y2="380" stroke="#0097A9" strokeWidth="0.4" />
          <line x1="210" y1="310" x2="10" y2="160" stroke="#0097A9" strokeWidth="0.4" />
          <line x1="210" y1="310" x2="410" y2="160" stroke="#0097A9" strokeWidth="0.4" />
          {/* Inner detail */}
          <circle cx="210" cy="210" r="80" stroke="#0097A9" strokeWidth="0.5" fill="none" strokeDasharray="4 8" />
          <circle cx="210" cy="210" r="130" stroke="#0097A9" strokeWidth="0.3" fill="none" strokeDasharray="2 12" />
          {/* Center dot */}
          <circle cx="210" cy="210" r="4" fill="#0097A9" opacity="0.6" />
          {/* Crosshairs */}
          <line x1="160" y1="210" x2="260" y2="210" stroke="#0097A9" strokeWidth="0.5" />
          <line x1="210" y1="160" x2="210" y2="260" stroke="#0097A9" strokeWidth="0.5" />
        </svg>
      </motion.div>

      {/* Second counter-rotating ring */}
      <motion.div
        className="absolute"
        style={{ right: "6rem", width: 280, height: 280, opacity: 0.12 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg" width="280" height="280">
          <circle cx="140" cy="140" r="130" stroke="#0097A9" strokeWidth="0.6" fill="none" strokeDasharray="6 6" />
          <circle cx="140" cy="140" r="100" stroke="#00A8C0" strokeWidth="0.4" fill="none" />
          <polygon points="140,20 260,100 220,240 60,240 20,100" stroke="#0097A9" strokeWidth="0.6" fill="none" />
        </svg>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden bg-[#040E15]">
      {/* Background Slideshow */}
      <AnimatePresence initial={false}>
        <motion.img
          key={currentImage}
          src={images[currentImage]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.55, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Offshore Engineering"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-[#00263E]/60 via-transparent to-[#040E15]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040E15]/70 via-transparent to-transparent" />

      {/* CSS Geometric 3D-style decoration */}
      <GeometricOrb />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-12 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-4xl"
        >
          <motion.div
            className="inline-block bg-[#0097A9]/20 border border-[#0097A9]/40 backdrop-blur-sm px-4 py-1.5 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-[#0097A9] font-bold text-sm tracking-widest uppercase">
              Global Subsea Solutions
            </span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.05] tracking-tight mb-6">
            Engineering the Future of the Deep
          </h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl leading-relaxed mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Delivering mission critical solutions across the world's most demanding environments with uncompromising precision and capability.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a
              href="#services"
              className="bg-[#0097A9] hover:bg-[#007A8A] text-white px-8 py-4 text-center font-bold tracking-wider uppercase transition-colors"
              data-testid="hero-cta-services"
            >
              Explore Our Expertise
            </a>
            <a
              href="#projects"
              className="bg-transparent border border-white/30 hover:border-white hover:bg-white/5 text-white px-8 py-4 text-center font-bold tracking-wider uppercase transition-all"
              data-testid="hero-cta-projects"
            >
              View Global Projects
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-[#0097A9] to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
