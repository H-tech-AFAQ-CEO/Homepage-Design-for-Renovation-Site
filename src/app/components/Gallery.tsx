import { motion } from "motion/react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    id: 1,
    title: "Modern Marble Bathroom",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1658760046471-896cbc719c9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBiYXRocm9vbSUyMG1hcmJsZXxlbnwxfHx8fDE3NzIwOTMxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    location: "Yorkville, Toronto"
  },
  {
    id: 2,
    title: "Contemporary Basement Suite",
    category: "Basement",
    image: "https://images.unsplash.com/photo-1646592474151-d3841bff594a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlbWVudCUyMHJlbm92YXRpb258ZW58MXx8fHwxNzcyMDkzMTMyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    location: "North York"
  },
  {
    id: 3,
    title: "Luxury Spa Bathroom",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1764475501545-d5cc9719af1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmF0aHJvb20lMjB2YW5pdHklMjBnb2xkfGVufDF8fHx8MTc3MjA5MzEzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    location: "Rosedale"
  },
  {
    id: 4,
    title: "Executive Tile Design",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMHJlbm92YXRpb24lMjB0aWxlc3xlbnwxfHx8fDE3NzIwOTMxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    location: "Etobicoke"
  },
  {
    id: 5,
    title: "Modern Living Space",
    category: "Basement",
    image: "https://images.unsplash.com/photo-1765277789240-c59006486eea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBob21lJTIwaW50ZXJpb3IlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzcyMDkzMTMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    location: "Scarborough"
  },
  {
    id: 6,
    title: "Premium Bathroom Remodel",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1658760046471-896cbc719c9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBiYXRocm9vbSUyMG1hcmJsZXxlbnwxfHx8fDE3NzIwOTMxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    location: "Downtown"
  }
];

export function Gallery() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-[#D4AF37]/10 px-4 py-2 mb-4">
            <span className="text-[#D4AF37] uppercase tracking-wider text-sm">
              Our Work
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Recent Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of stunning transformations across Toronto.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center space-x-4 mb-12"
        >
          {["All", "Bathroom", "Basement"].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 transition-all ${
                filter === category
                  ? "bg-[#D4AF37] text-black"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 overflow-hidden bg-gray-200 mb-4">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-[#D4AF37] px-3 py-1 text-sm text-black">
                  {project.category}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-1 group-hover:text-[#D4AF37] transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600">{project.location}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-black text-white px-8 py-4 hover:bg-[#D4AF37] hover:text-black transition-colors group"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
