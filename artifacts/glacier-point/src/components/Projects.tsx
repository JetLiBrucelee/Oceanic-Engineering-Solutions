import rigRun from "@assets/rig-run.webp";
import vessel1 from "@assets/vessel1.jpg";
import oceaneeringBanner from "@assets/oceaneering-banner.png";
import vessel2 from "@assets/vessel2.jpg";

const projects = [
  {
    title: "Project Borealis",
    location: "North Sea",
    description: "Complete subsea tieback installation at 1200 meters depth integrating advanced pipeline flow assurance technology.",
    image: rigRun,
  },
  {
    title: "Leviathan Array",
    location: "Gulf of Mexico",
    description: "Deployment of autonomous ROV squadrons for continuous structural inspection of deepwater drilling platforms.",
    image: vessel1,
  },
  {
    title: "Arctic Shield",
    location: "Beaufort Sea",
    description: "Ice class structural reinforcements and winterization of critical marine assets ensuring year round operational capability.",
    image: oceaneeringBanner,
  },
  {
    title: "Pacific Meridian",
    location: "South China Sea",
    description: "Geotechnical marine survey mapping over 5000 square kilometers for renewable energy infrastructure routing.",
    image: vessel2,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16">
          <div>
            <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Proven Worldwide
            </h2>
            <div className="h-1 w-20 bg-[#0097A9]"></div>
          </div>
          <p className="text-gray-600 mt-6 md:mt-0 max-w-xl text-lg">
            A selection of our landmark achievements demonstrating engineering supremacy across the global maritime sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden h-[400px] bg-[#00263E]">
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040E15] via-[#040E15]/50 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[#0097A9] font-bold tracking-widest uppercase text-sm mb-2 block">
                  {project.location}
                </span>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
