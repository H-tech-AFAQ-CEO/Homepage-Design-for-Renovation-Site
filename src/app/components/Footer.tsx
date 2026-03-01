import { Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <span className="text-2xl font-bold tracking-tight">
                NOBEL
                <span className="text-[#D4AF37]"> BASEMENTS</span>
                <span className="block text-xs tracking-[0.3em] mt-1">& BATHROOMS</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Transforming Toronto homes with premium basement and bathroom renovations since 2009. 
              Licensed, insured, and committed to excellence.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#D4AF37] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#D4AF37] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#D4AF37] flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-[#D4AF37]">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "Gallery", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-[#D4AF37]">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+1234567890"
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors flex items-center space-x-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>(123) 456-7890</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@nobelrenovations.com"
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors flex items-center space-x-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>info@nobelrenovations.com</span>
                </a>
              </li>
              <li className="text-gray-400 pt-2">
                Serving Greater Toronto Area
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Nobel Basements & Bathrooms. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
              Warranty Information
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
