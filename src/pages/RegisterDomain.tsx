import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DomainSearch from '@/components/DomainSearch';
import { Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const tlds = [
  { extension: '.com', price: '$12.99', popular: true },
  { extension: '.net', price: '$14.99', popular: true },
  { extension: '.org', price: '$13.99', popular: true },
  { extension: '.so', price: '$24.99', popular: false },
  { extension: '.info', price: '$11.99', popular: false },
  { extension: '.biz', price: '$13.99', popular: false },
];

const RegisterDomain = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-[#031538]">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(6,182,212,0.2),transparent_70%)]" />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><path d=\"M0 100 H200 M100 0 V200\" stroke=\"%2306b6d4\" stroke-opacity=\"0.12\" stroke-width=\"0.5\"/></svg>')",
                backgroundSize: '400px',
              }}
            />
          </div>
          <div className="relative container mx-auto px-4 text-center z-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 mb-6">
              <Globe className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
            >
              Register Your Domain
            </h1>
            
            <p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-cyan-200"
            >
              Secure your perfect domain name today
            </p>
          </div>
        </section>

        {/* Domain Search */}
        <section className="relative py-20 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"180\" height=\"180\"><g fill=\"none\" stroke=\"%230A4DA2\" stroke-opacity=\"0.1\" stroke-width=\"1\"><path d=\"M0 90 H180 M90 0 V180\"/></g></svg>')",
              backgroundSize: '260px',
            }}
          />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10">
            <div className="max-w-6xl mx-auto">
              <DomainSearch />
            </div>
            
            <div className="mt-8 text-center">
              <a 
                href="https://fiddotechnology.com/billing/cart.php?a=add&domain=register"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 flex items-center gap-2 mx-auto"
                >
                  Browse All Domains
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Popular Extensions */}
        <section className="relative py-20 bg-gray-50 overflow-hidden">
          <div
            className="absolute inset-0 opacity-15 mix-blend-overlay"
            style={{
              backgroundImage: "radial-gradient(rgba(6,182,212,0.15) 1px, transparent 1px)",
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative container mx-auto px-4 z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900"
            >
              Popular Domain Extensions
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {tlds.map((tld, idx) => (
                <div
                  key={tld.extension}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`bg-white p-6 rounded-xl shadow-lg text-center transition-all ${
                    tld.popular ? 'border-2 border-blue-500' : 'border border-gray-200'
                  }`}
                >
                  {tld.popular && (
                    <span className="inline-block bg-blue-600 text-white text-xs px-3 py-1 rounded-full mb-2 font-semibold">
                      Popular
                    </span>
                  )}
                  <h3 className="text-2xl font-bold mb-2 text-slate-900">{tld.extension}</h3>
                  <p className="text-3xl font-bold text-blue-600 mb-4">{tld.price}</p>
                  <p className="text-sm text-gray-600">per year</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Our Domain Services */}
        <section className="relative py-20 bg-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"200\"><path d=\"M0 80 Q300 20, 600 80 T1200 80\" fill=\"none\" stroke=\"%2306b6d4\" stroke-width=\"2\" opacity=\"0.3\"/></svg>')",
              backgroundSize: '1400px 300px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-3xl z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-slate-900"
            >
              Why Choose Our Domain Services
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'Easy Management', desc: 'Intuitive control panel for managing DNS, forwarding, and domain settings' },
                { title: 'Free Privacy Protection', desc: 'Keep your personal information private with WHOIS protection' },
                { title: 'Auto-Renewal', desc: 'Never lose your domain with automatic renewal options' },
                { title: '24/7 Support', desc: 'Expert assistance whenever you need help with your domain' }
              ].map((item, idx) => (
                <div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default RegisterDomain;
