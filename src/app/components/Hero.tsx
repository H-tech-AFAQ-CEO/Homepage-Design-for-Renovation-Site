import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    project: "basement"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
    alert("Thank you! We'll contact you shortly.");
  };

  return (
    <section id="home" className="pt-32 pb-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Copy & Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-[#D4AF37]/10 px-4 py-2 mb-6">
              <span className="text-[#D4AF37] uppercase tracking-wider text-sm">
                Toronto's Premier Renovation Experts
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Transform Your Space Into
              <span className="text-[#D4AF37]"> Excellence</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Luxury basement and bathroom renovations that increase your home's value
              and enhance your lifestyle. Premium craftsmanship, transparent pricing,
              guaranteed results.
            </p>

            {/* Benefits List */}
            <div className="space-y-3 mb-10">
              {[
                "Licensed & insured contractors",
                "15+ years of renovation expertise",
                "Fixed-price quotes, no surprises",
                "Completed on time, every time"
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Quick Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white p-6 shadow-lg border border-gray-100"
            >
              <h3 className="text-xl mb-4">Get Your Free Estimate</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                >
                  <option value="basement">Basement Renovation</option>
                  <option value="bathroom">Bathroom Renovation</option>
                  <option value="both">Both</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] text-black py-4 hover:bg-[#C4A137] transition-colors flex items-center justify-center space-x-2 group"
                >
                  <span>Request Free Consultation</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
              <p className="text-sm text-gray-500 mt-3 text-center">
                No obligation • Responds within 24 hours
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[600px] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1658760046471-896cbc719c9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBiYXRocm9vbSUyMG1hcmJsZXxlbnwxfHx8fDE3NzIwOTMxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Luxury bathroom renovation"
                className="w-full h-full object-cover"
              />
              {/* Gold accent overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37] opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-black opacity-10"></div>
            </div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl border border-gray-100"
            >
              <div className="text-4xl font-bold text-[#D4AF37] mb-1">500+</div>
              <div className="text-sm text-gray-600">Projects Completed</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute -top-6 -right-6 bg-black text-white p-6 shadow-xl"
            >
              <div className="text-4xl font-bold text-[#D4AF37] mb-1">4.9★</div>
              <div className="text-sm">Google Rating</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
