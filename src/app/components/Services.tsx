import { motion } from "motion/react";
import { Home, Droplets, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const services = [
  {
    icon: Home,
    title: "Basement Renovations",
    description: "Transform unused space into functional living areas. Home theaters, guest suites, home offices, and entertainment zones.",
    features: ["Waterproofing", "Flooring", "Lighting Design", "Custom Layouts"],
    image: "https://images.unsplash.com/photo-1646592474151-d3841bff594a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlbWVudCUyMHJlbm92YXRpb258ZW58MXx8fHwxNzcyMDkzMTMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    icon: Droplets,
    title: "Bathroom Renovations",
    description: "Luxury bathrooms that combine style and function. From spa-like retreats to efficient powder rooms.",
    features: ["Custom Vanities", "Tile Work", "Modern Fixtures", "Heated Floors"],
    image: "https://images.unsplash.com/photo-1764475501545-d5cc9719af1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmF0aHJvb20lMjB2YW5pdHklMjBnb2xkfGVufDF8fHx8MTc3MjA5MzEzMnww&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#D4AF37]/10 px-4 py-2 mb-4">
            <span className="text-[#D4AF37] uppercase tracking-wider text-sm">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Specialized Renovation Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From concept to completion, we deliver exceptional results that exceed expectations.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative h-[400px] overflow-hidden group">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className="absolute top-6 left-6 bg-[#D4AF37] p-4">
                    <service.icon className="w-8 h-8 text-black" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#D4AF37]"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-black border-b-2 border-[#D4AF37] pb-1 hover:text-[#D4AF37] transition-colors group"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
