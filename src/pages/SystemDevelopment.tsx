import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Code, Database, Cloud, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const heroStyle = { background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)' };
const gridStyle = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '48px 48px' };
const sectionGrid = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '32px 32px' };

const services = [
  { icon: Code, title: 'Web Applications', desc: 'Scalable web apps using React, Node.js, and modern frameworks' },
  { icon: Database, title: 'Database Solutions', desc: 'Optimized MySQL, PostgreSQL, and MongoDB implementations' },
  { icon: Cloud, title: 'Cloud Architecture', desc: 'AWS, Azure, and GCP cloud infrastructure design' },
  { icon: Cpu, title: 'API Development', desc: 'RESTful and GraphQL APIs for seamless integrations' },
];

const SystemDevelopment = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-950 overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none gradient-mesh" />
      <Header />
      <main className="flex-1">
        <section className="relative py-8 md:py-12 overflow-hidden bg-[#031538]">
          <div className="absolute inset-0 opacity-95" style={heroStyle} />
          <div className="absolute inset-0 opacity-[0.06]" style={gridStyle} />
          <div className="relative container mx-auto px-4 md:px-6 text-center z-10 max-w-4xl">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-white/20 mb-3">
              <Code className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Enterprise System Development</h1>
            <p className="text-white/85 text-sm md:text-base max-w-2xl mx-auto">Custom software solutions built with cutting-edge technology for modern businesses</p>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-6xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Services</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Our Development Services</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
              {services.map((service) => (
                <div key={service.title} className="text-center p-6 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center mx-auto mb-4 text-fiddo-blue dark:text-fiddo-cyan">
                    <service.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Stack</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Technology Stack</h2>
            </header>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['React', 'Node.js', 'TypeScript', 'Python', 'MySQL', 'MongoDB', 'Docker', 'AWS'].map((tech) => (
                <div key={tech} className="p-4 rounded-xl text-center border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Process</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Development Process</h2>
            </header>
            <div className="space-y-4">
              {[
                { num: 1, title: 'Discovery & Planning', desc: 'Understanding your business requirements, goals, and technical specifications' },
                { num: 2, title: 'Design & Architecture', desc: 'Creating system architecture, database schemas, and user interface designs' },
                { num: 3, title: 'Development', desc: 'Agile development with regular sprints and continuous client feedback' },
                { num: 4, title: 'Testing & Deployment', desc: 'Comprehensive testing, quality assurance, and smooth production deployment' },
                { num: 5, title: 'Support & Maintenance', desc: 'Ongoing support, updates, and system optimization' },
              ].map((step) => (
                <div key={step.num} className="flex items-start gap-4 p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/50 dark:bg-gray-800/30">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-fiddo-blue to-fiddo-cyan text-white flex items-center justify-center shrink-0 font-bold text-sm">{step.num}</div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="relative container mx-auto px-4 md:px-6 text-center z-10 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">Ready to Build Your Solution?</h2>
            <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base mb-6">Let's discuss your project and create a custom development roadmap</p>
            <Button asChild size="lg" className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold">
              <Link to="/contact">Book Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SystemDevelopment;
