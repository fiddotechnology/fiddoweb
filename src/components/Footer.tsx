import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#001F3F] via-[#0A4DA2] to-[#001F3F] text-white">
      {/* Subtle single pattern: diagonal lines */}
      <div 
        className="absolute inset-0 opacity-4"
        style={{
          backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"140\" height=\"140\"><path d=\"M0 140 L140 0 M-40 40 L40 -40 M100 180 L180 100\" stroke=\"%2306b6d4\" stroke-width=\"1\" opacity=\"0.22\"/></svg>')",
          backgroundSize: '140px 140px',
        }}
      />

      <div className="relative container mx-auto px-4 py-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img
                src="/logowe.png"
                alt="FIDDO TECHNOLOGY"
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Reliable hosting, domain registration, cybersecurity, and software solutions that empower your digital growth.
            </p>
            <p className="text-cyan-400 text-sm font-semibold">
              Your technology. Secured. Simplified.
            </p>
          </div>

          {/* Hosting Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-cyan-400">Hosting & Domains</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/hosting/web-hosting"
                  className="text-gray-300 hover:text-cyan-400 text-sm flex items-center gap-2 group transition-colors"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full group-hover:w-2 transition-all"></span>
                  Web Hosting
                </Link>
              </li>
              <li>
                <Link
                  to="/hosting/email-hosting"
                  className="text-gray-300 hover:text-cyan-400 text-sm flex items-center gap-2 group transition-colors"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full group-hover:w-2 transition-all"></span>
                  Email Hosting
                </Link>
              </li>
              <li>
                <Link
                  to="/domains/register-domain"
                  className="text-gray-300 hover:text-cyan-400 text-sm flex items-center gap-2 group transition-colors"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full group-hover:w-2 transition-all"></span>
                  Domain Registration
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-cyan-400">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/services/web-design"
                  className="text-gray-300 hover:text-cyan-400 text-sm flex items-center gap-2 group transition-colors"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full group-hover:w-2 transition-all"></span>
                  Web Design
                </Link>
              </li>
              <li>
                <Link
                  to="/services/system-development"
                  className="text-gray-300 hover:text-cyan-400 text-sm flex items-center gap-2 group transition-colors"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full group-hover:w-2 transition-all"></span>
                  System Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/cyber-security"
                  className="text-gray-300 hover:text-cyan-400 text-sm flex items-center gap-2 group transition-colors"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full group-hover:w-2 transition-all"></span>
                  Cyber Security
                </Link>
              </li>
              <li>
                <Link
                  to="/services/home-automation"
                  className="text-gray-300 hover:text-cyan-400 text-sm flex items-center gap-2 group transition-colors"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full group-hover:w-2 transition-all"></span>
                  Home Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-cyan-400">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:support@fiddotechnology.com"
                  className="flex items-start gap-3 text-gray-300 hover:text-cyan-400 transition-colors group"
                >
                  <Mail className="w-5 h-5 mt-0.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">support@fiddotechnology.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+252614797654"
                  className="flex items-start gap-3 text-gray-300 hover:text-cyan-400 transition-colors group"
                >
                  <Phone className="w-5 h-5 mt-0.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">+252 61 479 7654</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 mt-0.5 text-cyan-400" />
                <span className="text-sm">Mogadishu, Somalia</span>
              </li>
            </ul>

            {/* 🌐 Socials */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.facebook.com/fiddotechnology"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 flex items-center justify-center transition-all group"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              </a>
              <a
                href="https://twitter.com/fiddotechnology"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 flex items-center justify-center transition-all group"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com/company/fiddotechnology"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 flex items-center justify-center transition-all group"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* 🔹 Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2024 FIDDO TECHNOLOGY. All Rights Reserved.
            </p>

            <div className="flex gap-6 text-sm">
              <Link
                to="/about"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Contact
              </Link>
              <a
                href="https://fiddotechnology.com/billing/submitticket.php"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
