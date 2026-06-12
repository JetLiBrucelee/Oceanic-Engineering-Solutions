import { Link } from "wouter";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export function Footer() {
  const { address_ny, address_ak, phone } = useSiteSettings();
  const [ny1, ny2] = address_ny.split("\n");
  const [ak1, ak2] = address_ak.split("\n");
  return (
    <footer className="bg-[#040E15] pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10L90 80H10L50 10Z" fill="#8B5CF6" fillOpacity="0.85"/>
                <path d="M50 30L75 75H25L50 30Z" fill="#00263E"/>
                <circle cx="50" cy="50" r="10" stroke="#F59E0B" strokeWidth="4"/>
                <circle cx="50" cy="50" r="2" fill="#F59E0B"/>
              </svg>
              <span className="font-serif font-bold tracking-tight leading-tight">
                <span className="text-white">GLACIER </span><span className="text-[#8B5CF6]">POINT</span><br/>
                <span className="text-amber-400">ENGINEERING</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Commanding extreme environments with precision aerospace engineering.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Capabilities</h4>
            <ul className="space-y-3">
              {[
                { label: "Subsea Engineering", href: "/services" },
                { label: "ROV Operations", href: "/services" },
                { label: "Asset Integrity", href: "/services" },
                { label: "Project Management", href: "/services" },
              ].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-400 hover:text-[#0097A9] text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">New York Hub</h4>
            <address className="text-gray-400 text-sm not-italic leading-relaxed">
              {ny1}<br/>
              {ny2}
            </address>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Alaska Hub</h4>
            <address className="text-gray-400 text-sm not-italic leading-relaxed mb-4">
              {ak1}<br/>
              {ak2}
            </address>
            <div className="text-gray-400 text-sm space-y-2">
              {phone && <p>Tel: {phone}</p>}
              <p>Email: support@glacierpointengineering.online</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © 2025 Glacier Point Engineering. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
