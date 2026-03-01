import { Phone, Mail } from "lucide-react";
import { motion } from "motion/react";

export function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold tracking-tight">
              NOBEL
              <span className="text-[#D4AF37]"> BASEMENTS</span>
              <span className="block text-xs tracking-[0.3em] mt-1">& BATHROOMS</span>
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-[#D4AF37] transition-colors">Home</a>
            <a href="#services" className="hover:text-[#D4AF37] transition-colors">Services</a>
            <a href="#gallery" className="hover:text-[#D4AF37] transition-colors">Gallery</a>
            <a href="#about" className="hover:text-[#D4AF37] transition-colors">About</a>
            <a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact</a>
          </nav>

          {/* Contact Info */}
          <div className="flex items-center space-x-4">
            <a href="tel:+1234567890" className="hidden lg:flex items-center space-x-2 hover:text-[#D4AF37] transition-colors">
              <Phone className="w-4 h-4" />
              <span>(123) 456-7890</span>
            </a>
            <a
              href="#contact"
              className="bg-[#D4AF37] text-black px-6 py-2.5 hover:bg-[#C4A137] transition-colors"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
