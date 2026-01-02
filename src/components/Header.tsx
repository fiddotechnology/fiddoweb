import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Server, Globe, ArrowRightLeft, Shield, Code, Smartphone, Home, Mail, Monitor } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm border-b border-gray-200">
      <nav className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img 
              src="/logo.png" 
              alt="FIDDO TECHNOLOGY Logo" 
              className="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-gray-50">
              Home
            </Link>

            {/* Hosting Mega Menu - Vertical */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('hosting')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-gray-50">
                <span>Hosting</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'hosting' && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white shadow-xl rounded-xl p-3 z-50 border border-gray-200">
                    <Link
                      to="/hosting/web-hosting"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Server className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">Web Hosting</h3>
                        <p className="text-sm text-gray-600 mt-1">Perfect for small to medium websites</p>
                      </div>
                    </Link>
                    <Link
                      to="/hosting/email-hosting"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Mail className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">Email Hosting</h3>
                        <p className="text-sm text-gray-600 mt-1">Professional business email solutions</p>
                      </div>
                    </Link>
                  </div>
                )}
            </div>

            {/* Domains Mega Menu - Vertical */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('domains')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-gray-50">
                <span>Domains</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'domains' && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white shadow-xl rounded-xl p-3 z-50 border border-gray-200">
                    <Link
                      to="/domains/register-domain"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Globe className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">Register Domain</h3>
                        <p className="text-sm text-gray-600 mt-1">Find your perfect domain name</p>
                      </div>
                    </Link>
                    <Link
                      to="/domains/transfer-domain"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <ArrowRightLeft className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">Transfer Domain</h3>
                        <p className="text-sm text-gray-600 mt-1">Move your domain to us</p>
                      </div>
                    </Link>
                  </div>
                )}
            </div>

            {/* Services Mega Menu - Vertical */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-gray-50">
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'services' && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white shadow-xl rounded-xl p-3 z-50 border border-gray-200">
                    <Link
                      to="/services/cyber-security"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Shield className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">Cyber Security</h3>
                        <p className="text-xs text-gray-600 mt-1">Protect your digital assets</p>
                      </div>
                    </Link>
                    <Link
                      to="/services/system-development"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Code className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">System Development</h3>
                        <p className="text-xs text-gray-600 mt-1">Custom enterprise solutions</p>
                      </div>
                    </Link>
                    <Link
                      to="/services/mobile-apps"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Smartphone className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">Mobile App Development</h3>
                        <p className="text-xs text-gray-600 mt-1">iOS & Android applications</p>
                      </div>
                    </Link>
                    <Link
                      to="/services/home-automation"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Home className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">Home Automation</h3>
                        <p className="text-xs text-gray-600 mt-1">Smart home & IoT solutions</p>
                      </div>
                    </Link>
                    <Link
                      to="/services/web-design"
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Monitor className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">Web Design</h3>
                        <p className="text-xs text-gray-600 mt-1">Modern, responsive websites</p>
                      </div>
                    </Link>
                  </div>
                )}
            </div>

            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-gray-50">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-gray-50">
              Contact
            </Link>
          </div>

          {/* Client Area Button */}
          <div className="hidden lg:block">
            <Button 
              asChild
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-md transition-colors"
            >
              <a href="/billing/clientarea.php">Client Area</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-md hover:bg-gray-50"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
            <div className="lg:hidden py-4 space-y-1 bg-white border-t border-gray-200">
              <Link to="/" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Home</Link>
              <Link to="/hosting/web-hosting" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Web Hosting</Link>
              <Link to="/hosting/email-hosting" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Email Hosting</Link>
              <Link to="/domains/register-domain" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Register Domain</Link>
              <Link to="/domains/transfer-domain" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Transfer Domain</Link>
              <Link to="/services/cyber-security" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Cyber Security</Link>
              <Link to="/services/system-development" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">System Development</Link>
              <Link to="/services/mobile-apps" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Mobile Apps</Link>
              <Link to="/services/home-automation" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Home Automation</Link>
              <Link to="/services/web-design" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Web Design</Link>
              <Link to="/about" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">About</Link>
              <Link to="/contact" className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Contact</Link>
              <Button asChild className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium">
                <a href="/billing/clientarea.php">Client Area</a>
              </Button>
            </div>
          )}
      </nav>
    </header>
  );
};

export default Header;
