import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: 35, suffix: "+", label: "Years Experience" },
  { value: 2800, suffix: "+", label: "Projects Completed" },
  { value: 47, suffix: "", label: "Countries Served" },
  { value: 4200, suffix: "+", label: "Team Members" },
];

function Counter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const increment = end / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="flex items-baseline gap-0.5 whitespace-nowrap mb-2">
      <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white">
        {count.toLocaleString()}
      </span>
      <span className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white">{suffix}</span>
    </div>
  );
}

export function Stats() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="relative py-24 bg-[#040E15] overflow-hidden">
      {/* Abstract background element */}
      <motion.div style={{ y }} className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] border border-[#0097A9] rounded-full transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 left-3/4 w-[600px] h-[600px] border border-[#0097A9] rounded-full transform -translate-x-1/2 -translate-y-1/2" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-4 gap-4 md:gap-12 text-center md:text-left">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center md:items-start min-w-[4rem] py-4 md:py-0">
              <Counter end={stat.value} suffix={stat.suffix} />
              <div className="text-[#0097A9] font-bold tracking-widest uppercase text-sm mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
