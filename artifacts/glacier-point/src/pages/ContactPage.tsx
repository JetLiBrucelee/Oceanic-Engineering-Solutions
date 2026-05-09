import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="bg-white min-h-screen text-gray-900 font-sans">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 bg-[#00263E] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #0097A9, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-4">Reach Us</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Initiate Contact
            </h1>
            <div className="h-1 w-20 bg-[#0097A9] mb-8"></div>
            <p className="text-gray-300 text-xl font-light max-w-2xl leading-relaxed">
              Engage our technical teams to discuss your next critical operation. Global reach begins with a single conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <Contact />

      {/* Additional Info */}
      <section className="py-16 bg-[#040E15]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-xs mb-3">Response Time</p>
              <p className="text-white font-serif text-2xl font-bold mb-2">Within 24 Hours</p>
              <p className="text-gray-400 text-sm">All inquiries receive a substantive response from a technical lead within one business day.</p>
            </div>
            <div>
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-xs mb-3">Emergency Line</p>
              <p className="text-white font-serif text-2xl font-bold mb-2">(774) 564-8357</p>
              <p className="text-gray-400 text-sm">Our operations desk is staffed 24 hours a day for clients with active projects or emergency requirements.</p>
            </div>
            <div>
              <p className="text-[#0097A9] font-bold uppercase tracking-widest text-xs mb-3">General Enquiries</p>
              <p className="text-white font-bold mb-2 break-all">support@glacierpointengineering.online</p>
              <p className="text-gray-400 text-sm">For general business enquiries, partnership proposals, and media requests.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
