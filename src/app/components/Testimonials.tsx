import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael Thompson",
    location: "Yorkville",
    rating: 5,
    text: "Nobel transformed our dated basement into a stunning home theater and bar area. The attention to detail was incredible, and they finished two days early. Worth every penny.",
    project: "Basement Renovation"
  },
  {
    name: "Sarah Chen",
    location: "North York",
    rating: 5,
    text: "Our master bathroom is now a spa-like retreat. The team was professional, clean, and incredibly skilled. They handled a tricky layout challenge beautifully.",
    project: "Bathroom Renovation"
  },
  {
    name: "David & Emma Wilson",
    location: "Rosedale",
    rating: 5,
    text: "We hired Nobel for both our basement and two bathrooms. Excellent communication throughout, transparent pricing, and the craftsmanship exceeded our expectations.",
    project: "Multiple Renovations"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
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
              Client Stories
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what homeowners across Toronto are saying.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 p-8 relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#D4AF37]/20" />

              {/* Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4">
                <div className="font-bold text-black">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.location}</div>
                <div className="text-sm text-[#D4AF37] mt-1">{testimonial.project}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-200 pt-12"
        >
          {[
            { label: "Google Rating", value: "4.9/5.0" },
            { label: "Projects Completed", value: "500+" },
            { label: "Years Experience", value: "15+" },
            { label: "Warranty", value: "5 Years" }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-[#D4AF37] mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
