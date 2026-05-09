import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Industries", href: "/industries" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, [location]);

  const navBg = isHome
    ? isScrolled
      ? "bg-[#00263E] shadow-xl py-4"
      : "bg-transparent py-6"
    : "bg-[#00263E] shadow-xl py-4";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-3 z-50"
          data-testid="link-logo"
        >
          <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10L90 80H10L50 10Z" fill="#8B5CF6" fillOpacity="0.85"/>
            <path d="M50 30L75 75H25L50 30Z" fill="#00263E"/>
            <circle cx="50" cy="50" r="10" stroke="#F59E0B" strokeWidth="4"/>
            <circle cx="50" cy="50" r="2" fill="#F59E0B"/>
          </svg>
          <span className="font-serif font-bold text-xl tracking-tight hidden sm:block leading-tight">
            <span className="text-white">GLACIER </span><span className="text-[#8B5CF6]">POINT</span><br/>
            <span className="text-amber-400">ENGINEERING</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location === link.href || location.startsWith(link.href + "/");
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium text-sm transition-colors uppercase tracking-wider ${
                  isActive ? "text-[#0097A9]" : "text-white/90 hover:text-[#0097A9]"
                }`}
                data-testid={`link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="bg-[#0097A9] text-white px-6 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-[#007A8A] transition-colors"
            data-testid="button-nav-cta"
          >
            Get in Touch
          </Link>
        </div>

        <button
          className="md:hidden text-white z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 right-0 bg-[#00263E] pt-24 pb-8 px-6 flex flex-col gap-6 shadow-2xl md:hidden"
          >
            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-lg font-medium tracking-wide uppercase ${
                    isActive ? "text-[#0097A9]" : "text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="bg-[#0097A9] text-white px-6 py-3 text-center font-bold uppercase tracking-wider mt-4"
            >
              Get in Touch
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
