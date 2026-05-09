import { useRef, useMemo, Suspense, Component } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion } from "framer-motion";
import * as THREE from "three";

const PROJECT_LOCATIONS = [
  { name: "Project Borealis", region: "North Sea", lat: 57, lon: 3 },
  { name: "Leviathan Array", region: "Gulf of Mexico", lat: 26, lon: -90 },
  { name: "Arctic Shield", region: "Beaufort Sea", lat: 71, lon: -140 },
  { name: "Pacific Meridian", region: "South China Sea", lat: 12, lon: 114 },
  { name: "West Africa Hub", region: "Niger Delta", lat: 4, lon: 7 },
  { name: "Southeast Asia", region: "Timor Sea", lat: -12, lon: 127 },
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function GlobeMarker({ lat, lon }: { lat: number; lon: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const pos = latLonToVector3(lat, lon, 2.05);

  useFrame((state) => {
    if (ref.current) {
      const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 2.5 + lat) * 0.25;
      ref.current.scale.setScalar(pulse);
    }
  });

  return (
    <mesh ref={ref} position={pos}>
      <sphereGeometry args={[0.055, 8, 8]} />
      <meshStandardMaterial color="#0097A9" emissive="#0097A9" emissiveIntensity={1.8} />
    </mesh>
  );
}

function GlobeRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.8, 0, 0]}>
      <torusGeometry args={[2.35, 0.008, 6, 120]} />
      <meshStandardMaterial color="#0097A9" transparent opacity={0.35} />
    </mesh>
  );
}

function GlobeEarth() {
  const groupRef = useRef<THREE.Group>(null);

  const wireframeGeom = useMemo(() => new THREE.IcosahedronGeometry(2, 10), []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Solid core */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial color="#00263E" transparent opacity={0.95} roughness={0.8} metalness={0.2} />
      </mesh>
      {/* Wireframe overlay */}
      <mesh geometry={wireframeGeom}>
        <meshStandardMaterial color="#0097A9" wireframe transparent opacity={0.07} />
      </mesh>
      {/* Graticule lines — latitude rings */}
      {[-60, -30, 0, 30, 60].map((lat) => {
        const y = 2 * Math.sin((lat * Math.PI) / 180);
        const r = 2 * Math.cos((lat * Math.PI) / 180);
        return (
          <mesh key={lat} position={[0, y, 0]}>
            <torusGeometry args={[r, 0.005, 4, 80]} />
            <meshStandardMaterial color="#0097A9" transparent opacity={0.15} />
          </mesh>
        );
      })}
      {/* Graticule lines — longitude rings */}
      {[0, 30, 60, 90, 120, 150].map((lon) => (
        <mesh key={lon} rotation={[0, (lon * Math.PI) / 180, 0]}>
          <torusGeometry args={[2, 0.005, 4, 80]} />
          <meshStandardMaterial color="#0097A9" transparent opacity={0.1} />
        </mesh>
      ))}
      {/* Project markers */}
      {PROJECT_LOCATIONS.map((loc) => (
        <GlobeMarker key={loc.name} lat={loc.lat} lon={loc.lon} />
      ))}
      <GlobeRing />
    </group>
  );
}

function GlobeScene() {
  const { camera } = useThree();

  useMemo(() => {
    camera.position.set(0, 0, 6);
  }, [camera]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[8, 8, 8]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-8, -4, -4]} intensity={0.6} color="#0097A9" />
      <GlobeEarth />
    </>
  );
}

class GlobeErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <SVGGlobeFallback />;
    return this.props.children;
  }
}

function SVGGlobeFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="opacity-30"
      >
        <svg viewBox="0 0 300 300" width="300" height="300" xmlns="http://www.w3.org/2000/svg">
          <circle cx="150" cy="150" r="140" stroke="#0097A9" strokeWidth="1" fill="none" />
          <ellipse cx="150" cy="150" rx="55" ry="140" stroke="#0097A9" strokeWidth="0.7" fill="none" />
          <ellipse cx="150" cy="150" rx="110" ry="140" stroke="#0097A9" strokeWidth="0.5" fill="none" />
          <line x1="10" y1="150" x2="290" y2="150" stroke="#0097A9" strokeWidth="0.7" />
          <ellipse cx="150" cy="150" rx="140" ry="50" stroke="#0097A9" strokeWidth="0.5" fill="none" />
          <ellipse cx="150" cy="150" rx="140" ry="100" stroke="#0097A9" strokeWidth="0.4" fill="none" />
          {[
            { x: 180, y: 80 }, { x: 110, y: 140 }, { x: 60, y: 90 },
            { x: 200, y: 155 }, { x: 140, y: 195 }, { x: 220, y: 120 },
          ].map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r="5" fill="#0097A9" opacity="0.8" />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}

function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const ctx = c.getContext("webgl") || (c.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!ctx) return false;
    const dbg = (ctx as WebGLRenderingContext).getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const vendor = (ctx as WebGLRenderingContext).getParameter(dbg.UNMASKED_VENDOR_WEBGL) as string;
      if (vendor && vendor.includes("0xffff")) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function Globe() {
  const webGL = useMemo(() => detectWebGL(), []);

  return (
    <section className="py-24 bg-[#00263E] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">
              Global Footprint
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Operating Across Every Major Offshore Basin
            </h2>
            <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
            <p className="text-gray-300 text-lg font-light leading-relaxed mb-10">
              From the Arctic shelf to the South China Sea our teams are deployed in the world's most productive and most demanding energy basins. Wherever the operation demands we are already there.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECT_LOCATIONS.map((loc) => (
                <div key={loc.name} className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-[#0097A9] flex-shrink-0 ring-2 ring-[#0097A9]/30" />
                  <div>
                    <p className="text-white font-bold text-sm">{loc.name}</p>
                    <p className="text-gray-400 text-xs uppercase tracking-wide">{loc.region}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="h-[420px] lg:h-[520px] w-full"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            {webGL ? (
              <GlobeErrorBoundary>
                <Suspense fallback={<SVGGlobeFallback />}>
                  <Canvas
                    camera={{ position: [0, 0, 6], fov: 40 }}
                    gl={{ antialias: true, alpha: true }}
                    onCreated={({ gl }) => {
                      gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                      gl.setClearColor(0x000000, 0);
                    }}
                  >
                    <GlobeScene />
                  </Canvas>
                </Suspense>
              </GlobeErrorBoundary>
            ) : (
              <SVGGlobeFallback />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
