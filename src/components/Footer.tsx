import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  hosting: [
    { to: '/hosting/web-hosting', label: 'Web Hosting' },
    { to: '/hosting/email-hosting', label: 'Email Hosting' },
    { to: '/domains/register-domain', label: 'Domain Registration' },
  ],
  services: [
    { to: '/services/web-design', label: 'Web Design' },
    { to: '/services/system-development', label: 'System Development' },
    { to: '/services/mobile-apps', label: 'Mobile Apps' },
    { to: '/services/cyber-security', label: 'Cyber Security' },
    { to: '/services/home-automation', label: 'Home Automation' },
  ],
};

const Footer = () => {
  return (
    <footer className="relative bg-[#031538] text-white overflow-hidden">
      {/* Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20h40M20 0v40' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.5), transparent)' }}
      />

      <div className="relative container mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20 z-10 max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12 lg:mb-14">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block mb-5">
              <img src="/logowe.png" alt="FIDDO Technology" className="h-12 w-auto" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-sm">
              Reliable hosting, domain registration, cybersecurity, and software solutions for your digital growth.
            </p>
            <p className="text-fiddo-cyan text-sm font-semibold">
              Your technology. Secured. Simplified.
            </p>
          </div>

          {/* Hosting & Domains */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-fiddo-cyan mb-4">
              Hosting & Domains
            </h4>
            <ul className="space-y-3">
              {footerLinks.hosting.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-slate-400 hover:text-white text-sm flex items-center gap-2 group transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-0.5 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-fiddo-cyan mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-slate-400 hover:text-white text-sm flex items-center gap-2 group transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-0.5 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 sm:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-fiddo-cyan mb-4">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:support@fiddotechnology.com"
                  className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-fiddo-cyan flex-shrink-0" />
                  <span className="text-sm break-all">support@fiddotechnology.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+252614797654"
                  className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 text-fiddo-cyan flex-shrink-0" />
                  <span className="text-sm">+252 61 479 7654</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-4 h-4 mt-0.5 text-fiddo-cyan flex-shrink-0" />
                <span className="text-sm">Mogadishu, Somalia</span>
              </li>
            </ul>

            <div className="flex gap-2 mt-6">
              <a
                href="https://www.facebook.com/fiddotechnology"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-fiddo-cyan/20 border border-white/10 hover:border-fiddo-cyan/30 flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-slate-400 hover:text-fiddo-cyan transition-colors" />
              </a>
              <a
                href="https://twitter.com/fiddotechnology"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-fiddo-cyan/20 border border-white/10 hover:border-fiddo-cyan/30 flex items-center justify-center transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 text-slate-400 hover:text-fiddo-cyan transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com/company/fiddotechnology"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-fiddo-cyan/20 border border-white/10 hover:border-fiddo-cyan/30 flex items-center justify-center transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-slate-400 hover:text-fiddo-cyan transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs sm:text-sm">
            &copy; {new Date().getFullYear()} FIDDO Technology. All rights reserved.
          </p>
          <nav className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm">
            <Link to="/about" className="text-slate-500 hover:text-fiddo-cyan transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-slate-500 hover:text-fiddo-cyan transition-colors">
              Contact
            </Link>
            <a
              href="https://fiddotechnology.com/billing/submitticket.php"
              className="text-slate-500 hover:text-fiddo-cyan transition-colors"
            >
              Support
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
