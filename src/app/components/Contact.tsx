import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "basement",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    alert("Thank you for your inquiry! We'll be in touch within 24 hours.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      project: "basement",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "(123) 456-7890",
      link: "tel:+1234567890"
    },
    {
      icon: Mail,
      label: "Email",
      value: "info@nobelrenovations.com",
      link: "mailto:info@nobelrenovations.com"
    },
    {
      icon: MapPin,
      label: "Service Area",
      value: "Greater Toronto Area",
      link: null
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon-Fri: 8AM-6PM",
      link: null
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gray-50">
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
              Get In Touch
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Contact us today for a free consultation and detailed quote. No obligation, just expert advice.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    placeholder="(416) 555-0123"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Project Type *</label>
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                >
                  <option value="basement">Basement Renovation</option>
                  <option value="bathroom">Bathroom Renovation</option>
                  <option value="both">Both</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Tell Us About Your Project</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                  placeholder="Share any details about your vision, timeline, or specific requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-black py-4 hover:bg-black hover:text-white transition-colors flex items-center justify-center space-x-2 group"
              >
                <span>Submit Inquiry</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-sm text-gray-500 text-center">
                We respect your privacy and will never share your information.
              </p>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="bg-white p-6 shadow-lg flex items-start space-x-4">
                  <div className="bg-[#D4AF37] p-3 flex-shrink-0">
                    <info.icon className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">{info.label}</div>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-lg font-bold hover:text-[#D4AF37] transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-lg font-bold">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Why Choose Us */}
            <div className="bg-black text-white p-8">
              <h3 className="text-2xl font-bold mb-6">Why Choose Nobel?</h3>
              <ul className="space-y-4">
                {[
                  "Licensed & insured professionals",
                  "Transparent, itemized quotes",
                  "On-time project completion",
                  "5-year craftsmanship warranty",
                  "Clean, organized work sites",
                  "Direct communication with project manager"
                ].map((item) => (
                  <li key={item} className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 bg-[#D4AF37] mt-2 flex-shrink-0"></div>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
