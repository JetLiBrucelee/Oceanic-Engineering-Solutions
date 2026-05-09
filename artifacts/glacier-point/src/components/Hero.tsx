import { useEffect, useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, AnimatePresence } from "framer-motion";
import vessel1 from "@assets/vessel1.jpg";
import rigRun from "@assets/rig-run.webp";
import oceaneeringBanner from "@assets/oceaneering-banner.png";
import * as THREE from "three";

const images = [vessel1, rigRun, oceaneeringBanner];

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl") ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!ctx) return false;
    const ext = (ctx as WebGLRenderingContext).getExtension("WEBGL_debug_renderer_info");
    if (ext) {
      const vendor = (ctx as WebGLRenderingContext).getParameter(ext.UNMASKED_VENDOR_WEBGL) as string;
      if (vendor && vendor.toLowerCase().includes("0xffff")) return false;
    }
    return true;
  } catch {
    return false;
  }
}

function RotatingIcosahedron() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.08;
      outerRef.current.rotation.y = t * 0.12;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.12;
      innerRef.current.rotation.y = t * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.05;
      ringRef.current.rotation.x = Math.PI / 4 + Math.sin(t * 0.3) * 0.1;
    }
  });

  return (
    <group position={[2.5, 0, 0]}>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshStandardMaterial color="#0097A9" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial color="#00A8C0" wireframe transparent opacity={0.25} />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[2.8, 0.02, 6, 80]} />
        <meshStandardMaterial color="#0097A9" transparent opacity={0.3} />
      </mesh>
      <pointLight position={[3, 3, 3]} intensity={1.2} color="#0097A9" />
      <pointLight position={[-3, -3, -3]} intensity={0.6} color="#00263E" />
    </group>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#0097A9" size={0.04} transparent opacity={0.5} />
    </points>
  );
}

function SVGOrb() {
  return (
    <div className="absolute right-0 top-0 w-full h-full pointer-events-none flex items-center justify-end pr-8 md:pr-24 overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ width: 400, height: 400, opacity: 0.18 }}
      >
        <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" width="420" height="420">
          <circle cx="210" cy="210" r="200" stroke="#0097A9" strokeWidth="0.8" fill="none" />
          <circle cx="210" cy="210" r="180" stroke="#0097A9" strokeWidth="0.4" fill="none" strokeDasharray="4 8" />
          <line x1="210" y1="10" x2="10" y2="160" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="210" y1="10" x2="410" y2="160" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="210" y1="10" x2="210" y2="310" stroke="#0097A9" strokeWidth="0.4" />
          <line x1="10" y1="160" x2="410" y2="160" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="10" y1="160" x2="110" y2="380" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="410" y1="160" x2="310" y2="380" stroke="#0097A9" strokeWidth="0.8" />
          <line x1="110" y1="380" x2="310" y2="380" stroke="#0097A9" strokeWidth="0.8" />
          <circle cx="210" cy="210" r="80" stroke="#0097A9" strokeWidth="0.5" fill="none" strokeDasharray="4 8" />
          <circle cx="210" cy="210" r="4" fill="#0097A9" opacity="0.6" />
          <line x1="160" y1="210" x2="260" y2="210" stroke="#0097A9" strokeWidth="0.5" />
          <line x1="210" y1="160" x2="210" y2="260" stroke="#0097A9" strokeWidth="0.5" />
        </svg>
      </motion.div>
      <motion.div
        className="absolute"
        style={{ right: "6rem", width: 260, height: 260, opacity: 0.1 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" width="260" height="260">
          <circle cx="130" cy="130" r="120" stroke="#0097A9" strokeWidth="0.6" fill="none" strokeDasharray="6 6" />
          <polygon points="130,20 240,95 200,220 60,220 20,95" stroke="#0097A9" strokeWidth="0.6" fill="none" />
        </svg>
      </motion.div>
    </div>
  );
}

function ThreeScene() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.85 }}>
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 9], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            gl.setClearColor(0x000000, 0);
          }}
        >
          <ambientLight intensity={0.3} />
          <RotatingIcosahedron />
          <ParticleField />
        </Canvas>
      </Suspense>
    </div>
  );
}

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [webGLAvailable, setWebGLAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    setWebGLAvailable(detectWebGL());
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden bg-[#040E15]">
      <AnimatePresence initial={false}>
        <motion.img
          key={currentImage}
          src={images[currentImage]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.52, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Offshore Engineering Operations"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-[#00263E]/60 via-transparent to-[#040E15]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040E15]/70 via-transparent to-transparent" />

      {webGLAvailable === true && <ThreeScene />}
      {webGLAvailable === false && <SVGOrb />}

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
