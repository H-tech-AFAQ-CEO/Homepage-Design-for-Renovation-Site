import { motion } from "motion/react";
import { Lightbulb, FileText, Hammer, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "Consultation",
    description: "Free in-home consultation to understand your vision and provide expert recommendations."
  },
  {
    icon: FileText,
    title: "Design & Quote",
    description: "Detailed design proposal with transparent pricing and timeline. No hidden costs."
  },
  {
    icon: Hammer,
    title: "Construction",
    description: "Expert craftsmen bring your vision to life with minimal disruption to your daily routine."
  },
  {
    icon: CheckCircle2,
    title: "Final Walkthrough",
    description: "Complete inspection and quality assurance. We're not done until you're thrilled."
  }
];

export function Process() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#D4AF37]/20 px-4 py-2 mb-4">
            <span className="text-[#D4AF37] uppercase tracking-wider text-sm">
              How It Works
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Simple, Streamlined Process
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From concept to completion in four clear steps. No surprises, just exceptional results.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 text-8xl font-bold text-[#D4AF37]/10">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div className="relative bg-[#D4AF37] w-16 h-16 flex items-center justify-center mb-6">
                <step.icon className="w-8 h-8 text-black" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {step.description}
              </p>

              {/* Connector Line (except last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-[#D4AF37]/30"></div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-block bg-[#D4AF37] text-black px-8 py-4 hover:bg-white transition-colors"
          >
            Start Your Project Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
