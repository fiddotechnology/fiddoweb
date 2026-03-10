import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Target, Eye, Award, Building2 } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-950 overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none gradient-mesh" />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-8 md:py-12 overflow-hidden bg-[#031538]">
          <div
            className="absolute inset-0 opacity-95"
            style={{
              background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '48px 48px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 text-center z-10 max-w-4xl">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-white/20 mb-3">
              <Building2 className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
              About FIDDO Technology
            </h1>
            <p className="text-white/85 text-sm md:text-base max-w-2xl mx-auto">
              Your trusted partner in technology solutions.
            </p>
          </div>
        </section>

        {/* Who We Are */}
        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Who we are</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">Our story</h2>
              <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
                FIDDO Technology is a global technology provider specializing in web hosting, domain registration, cybersecurity, software, mobile apps, and home automation. We deliver reliable, innovative, and secure solutions to help businesses and individuals succeed.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
              {[
                { icon: Target, title: 'Our Mission', desc: 'To empower businesses with secure and innovative technology that drives sustainable growth.' },
                { icon: Eye, title: 'Our Vision', desc: 'To become a globally recognized leader in digital transformation and trusted technology solutions.' },
                { icon: Award, title: 'Our Values', desc: 'Innovation, integrity, customer focus, and excellence define how we operate.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-5 md:p-6 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center mb-4 text-fiddo-blue dark:text-fiddo-cyan">
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Why choose us</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">What we offer</h2>
            </header>
            <div className="space-y-4">
              {[
                { title: 'Expert Team', desc: 'Certified professionals with years of experience in their fields.' },
                { title: '24/7 Support', desc: 'Always here to help you — anytime, anywhere.' },
                { title: 'Cutting-Edge Technology', desc: 'We implement the latest technologies and industry best practices.' },
                { title: 'Competitive Pricing', desc: 'Top-tier services at fair, transparent prices — no hidden fees.' },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="relative container mx-auto px-4 md:px-6 max-w-3xl z-10 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Our commitment</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">Dedicated to your success</h2>
            <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
              At FIDDO Technology, we are dedicated to excellence, innovation, and client success. Whether you need reliable hosting, enterprise-grade cybersecurity, or automation for your business and home, we bring expertise and commitment to every project.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
