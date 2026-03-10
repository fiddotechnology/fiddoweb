import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Server, Globe, ArrowRightLeft, Shield, Code, Smartphone, Home, Mail, Monitor } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-gray-800">
      <nav className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center group">
            <img
              src="/logo.png"
              alt="FIDDO TECHNOLOGY"
              className="h-9 w-auto object-contain group-hover:opacity-90 transition-opacity"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-0.5">
            <Link
              to="/"
              className="text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan font-medium px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors"
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('hosting')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan font-medium px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors">
                <span>Hosting</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'hosting' && (
                <div className="absolute top-full left-0 mt-1 w-72 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-slate-200 dark:border-gray-700 p-2 z-50">
                  <Link
                    to="/hosting/web-hosting"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-fiddo-blue/5 dark:hover:bg-fiddo-navy/30 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-fiddo-blue/10 dark:bg-fiddo-navy/40 flex items-center justify-center group-hover:bg-fiddo-blue/20 dark:group-hover:bg-fiddo-blue/30">
                      <Server className="w-5 h-5 text-fiddo-blue dark:text-fiddo-cyan" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-white block">Web Hosting</span>
                      <span className="text-sm text-slate-500 dark:text-gray-400">Small to medium sites</span>
                    </div>
                  </Link>
                  <Link
                    to="/hosting/email-hosting"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-fiddo-blue/5 dark:hover:bg-fiddo-navy/30 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-fiddo-blue/10 dark:bg-fiddo-navy/40 flex items-center justify-center group-hover:bg-fiddo-blue/20 dark:group-hover:bg-fiddo-blue/30">
                      <Mail className="w-5 h-5 text-fiddo-blue dark:text-fiddo-cyan" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-white block">Email Hosting</span>
                      <span className="text-sm text-slate-500 dark:text-gray-400">Business email</span>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('domains')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan font-medium px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors">
                <span>Domains</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'domains' && (
                <div className="absolute top-full left-0 mt-1 w-72 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-slate-200 dark:border-gray-700 p-2 z-50">
                  <Link
                    to="/domains/register-domain"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-fiddo-blue/5 dark:hover:bg-fiddo-navy/30 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-fiddo-blue/10 dark:bg-fiddo-navy/40 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-fiddo-blue dark:text-fiddo-cyan" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-white block">Register Domain</span>
                      <span className="text-sm text-slate-500 dark:text-gray-400">Find your domain</span>
                    </div>
                  </Link>
                  <Link
                    to="/domains/transfer-domain"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-fiddo-blue/5 dark:hover:bg-fiddo-navy/30 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-fiddo-blue/10 dark:bg-fiddo-navy/40 flex items-center justify-center">
                      <ArrowRightLeft className="w-5 h-5 text-fiddo-blue dark:text-fiddo-cyan" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-white block">Transfer Domain</span>
                      <span className="text-sm text-slate-500 dark:text-gray-400">Move to us</span>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan font-medium px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors">
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'services' && (
                <div className="absolute top-full left-0 mt-1 w-72 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-slate-200 dark:border-gray-700 p-2 z-50 max-h-[80vh] overflow-y-auto">
                  {[
                    { to: '/services/cyber-security', icon: Shield, label: 'Cyber Security', sub: 'Protect assets' },
                    { to: '/services/system-development', icon: Code, label: 'System Development', sub: 'Enterprise solutions' },
                    { to: '/services/mobile-apps', icon: Smartphone, label: 'Mobile Apps', sub: 'iOS & Android' },
                    { to: '/services/home-automation', icon: Home, label: 'Home Automation', sub: 'Smart home & IoT' },
                    { to: '/services/web-design', icon: Monitor, label: 'Web Design', sub: 'Responsive sites' },
                  ].map(({ to, icon: Icon, label, sub }) => (
                    <Link
                      key={to}
                      to={to}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-fiddo-blue/5 dark:hover:bg-fiddo-navy/30 transition-colors group"
                    >
                      <div className="w-11 h-11 rounded-xl bg-fiddo-blue/10 dark:bg-fiddo-navy/40 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-fiddo-blue dark:text-fiddo-cyan" />
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white block text-sm">{label}</span>
                        <span className="text-xs text-slate-500 dark:text-gray-400">{sub}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/products"
              className="text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan font-medium px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors"
            >
              Products
            </Link>
            <Link
              to="/about"
              className="text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan font-medium px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan font-medium px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors"
            >
              Contact
            </Link>
          </div>

          <div className="hidden lg:block">
            <Button
              asChild
              className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-medium px-5 py-2.5 shadow-lg "
            >
              <a href="https://fiddotechnology.com/billing">Client Area</a>
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200 dark:border-gray-800 space-y-0.5">
            <Link to="/" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/hosting/web-hosting" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Web Hosting</Link>
            <Link to="/hosting/email-hosting" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Email Hosting</Link>
            <Link to="/domains/register-domain" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Register Domain</Link>
            <Link to="/domains/transfer-domain" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Transfer Domain</Link>
            <Link to="/services/cyber-security" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Cyber Security</Link>
            <Link to="/services/system-development" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>System Development</Link>
            <Link to="/services/mobile-apps" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Mobile Apps</Link>
            <Link to="/services/home-automation" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Home Automation</Link>
            <Link to="/services/web-design" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Web Design</Link>
            <Link to="/products" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Products</Link>
            <Link to="/about" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/contact" className="block py-3 px-4 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <div className="pt-3 px-4">
              <Button asChild className="w-full rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-medium py-3">
                <a href="https://fiddotechnology.com/billing">Client Area</a>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
