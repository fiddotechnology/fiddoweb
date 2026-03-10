import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DomainSearch from '@/components/DomainSearch';
import { Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const tlds = [
  { extension: '.com', price: '$15', popular: true },
  { extension: '.net', price: '$15', popular: true },
  { extension: '.org', price: '$15', popular: true },
  { extension: '.so', price: '$24.99', popular: false },
  { extension: '.info', price: '$11.99', popular: false },
  { extension: '.biz', price: '$13.99', popular: false },
];

const heroGradient = { background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)' };
const gridPattern = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '48px 48px' };
const sectionPattern = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '32px 32px' };

const RegisterDomain = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-950 overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none gradient-mesh" />
      <Header />
      <main className="flex-1">
        <section className="relative py-8 md:py-12 overflow-hidden bg-[#031538]">
          <div className="absolute inset-0 opacity-95" style={heroGradient} />
          <div className="absolute inset-0 opacity-[0.06]" style={gridPattern} />
          <div className="relative container mx-auto px-4 md:px-6 text-center z-10 max-w-4xl">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-white/20 mb-3">
              <Globe className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Register Your Domain</h1>
            <p className="text-white/85 text-sm md:text-base">Secure your perfect domain name today</p>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionPattern} />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10 max-w-6xl">
            <DomainSearch />
            <div className="mt-8 text-center">
              <a href="https://fiddotechnology.com/billing/cart.php?a=add&domain=register" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold px-8 flex items-center gap-2 mx-auto">
                  Browse All Domains
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionPattern} />
          <div className="relative container mx-auto px-4 md:px-6 z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Extensions</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Popular Domain Extensions</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {tlds.map((tld) => (
                <div
                  key={tld.extension}
                  className={`p-5 rounded-xl text-center border bg-white dark:bg-gray-800/50 ${
                    tld.popular ? 'border-fiddo-blue/50 dark:border-fiddo-cyan/50' : 'border-slate-200/80 dark:border-gray-700/50'
                  }`}
                >
                  {tld.popular && (
                    <span className="inline-block bg-fiddo-blue/10 dark:bg-fiddo-cyan/10 text-fiddo-blue dark:text-fiddo-cyan text-xs px-3 py-1 rounded-full mb-2 font-semibold">Popular</span>
                  )}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{tld.extension}</h3>
                  <p className="text-2xl font-bold text-fiddo-blue dark:text-fiddo-cyan mb-2">{tld.price}</p>
                  <p className="text-sm text-slate-500 dark:text-gray-400">per year</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionPattern} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-3xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Why us</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Why Choose Our Domain Services</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: 'Easy Management', desc: 'Intuitive control panel for managing DNS, forwarding, and domain settings' },
                { title: 'Free Privacy Protection', desc: 'Keep your personal information private with WHOIS protection' },
                { title: 'Auto-Renewal', desc: 'Never lose your domain with automatic renewal options' },
                { title: '24/7 Support', desc: 'Expert assistance whenever you need help with your domain' },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/50 dark:bg-gray-800/30">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{item.desc}</p>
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
