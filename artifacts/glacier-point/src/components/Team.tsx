import { motion } from "framer-motion";
import { Link } from "wouter";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const otherLeadership = [
  {
    name: "Dr. Priya Sundaram",
    title: "Chief Technology Officer",
    bio: "PhD in Ocean Engineering from MIT. Pioneered real time ROV navigation systems that are now standard across the industry. Author of over forty peer reviewed technical publications.",
    photo: "/team-priya.png",
  },
  {
    name: "Callum O. Brennan",
    title: "VP of Global Operations",
    bio: "Oversaw construction and commissioning of pipeline networks exceeding 1,200 kilometers combined length. Expert in extreme environment logistics and Arctic marine operations.",
    photo: "/team-callum.png",
  },
  {
    name: "Erin T. Vasquez",
    title: "VP of Engineering",
    bio: "Licensed professional engineer specializing in structural integrity analysis for floating production systems. Led asset integrity programs for over 80 offshore installations worldwide.",
    photo: "/team-erin.png",
  },
  {
    name: "Daniel R. Harrison",
    title: "Director of Subsea Systems",
    bio: "Fifteen years of hands on subsea intervention design experience gained across the North Sea and Gulf of Mexico. Spearheaded the development of our in house autonomous inspection vehicle platform and holds patents in ROV guidance technology.",
    photo: "/team-daniel.png",
  },
  {
    name: "Dr. Lena M. Richter",
    title: "Director of Environmental Science",
    bio: "Environmental engineering specialist ensuring all operations meet or exceed international marine environmental protection standards. Advisory board member for the International Maritime Organization.",
    photo: "/team-lena.png",
  },
];

function MemberCard({ name, title, bio, photo, index }: { name: string; title: string; bio: string; photo: string; index: number }) {
  return (
    <motion.div
      key={name}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group bg-white border border-gray-100 p-8 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex items-center gap-5 mb-6">
        <div className="w-16 h-16 rounded-none overflow-hidden flex-shrink-0 bg-[#00263E] flex items-center justify-center group-hover:ring-2 group-hover:ring-[#0097A9] transition-all duration-300">
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="font-bold text-[#00263E] text-lg leading-tight">{name}</h3>
          <p className="text-[#0097A9] text-sm font-bold uppercase tracking-wider mt-1">{title}</p>
        </div>
      </div>
      <p className="text-gray-600 leading-relaxed text-sm">{bio}</p>
    </motion.div>
  );
}

export function Team() {
  const { ceo_name, ceo_image } = useSiteSettings();
  const ceoPhoto = ceo_image ? `/api/storage${ceo_image}` : "/team-marcus.png";

  const allMembers = [
    {
      name: ceo_name,
      title: "Chief Executive Officer",
      bio: "Former director of deepwater operations at a major offshore services contractor. Thirty years of experience leading large scale subsea infrastructure programs across six continents.",
      photo: ceoPhoto,
    },
    ...otherLeadership,
  ];

  return (
    <section id="team" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16">
          <div>
            <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Leadership Team
            </h2>
            <div className="h-1 w-20 bg-[#0097A9]"></div>
          </div>
          <p className="text-gray-600 mt-6 md:mt-0 max-w-lg text-lg font-light">
            Seasoned engineers and operators with decades of combined experience commanding the world's most demanding marine environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allMembers.map((member, index) => (
            <MemberCard key={member.name} {...member} index={index} />
          ))}
        </div>

        <motion.div
          className="mt-16 bg-[#00263E] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="text-[#0097A9] font-bold uppercase tracking-widest text-sm mb-3">Our People</p>
            <h3 className="text-white font-serif text-3xl font-bold max-w-xl">
              Over 4,200 engineers, technicians, and specialists operating across 47 countries.
            </h3>
          </div>
          <Link
            href="/careers"
            className="flex-shrink-0 bg-[#0097A9] hover:bg-[#007A8A] text-white px-8 py-4 font-bold tracking-wider uppercase transition-colors whitespace-nowrap"
          >
            Join Our Team
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
