import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Shield, Lock, Eye, AlertTriangle, CheckCircle, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { icon: Shield, title: 'Penetration Testing', description: 'Identify vulnerabilities before attackers do with comprehensive security assessments' },
  { icon: Lock, title: 'Security Audits', description: 'Complete evaluation of your systems, networks, and applications' },
  { icon: Eye, title: 'Threat Hunting', description: 'Proactive threat detection and response to emerging security risks' },
  { icon: AlertTriangle, title: '24/7 Monitoring', description: 'Round-the-clock security operations center monitoring your infrastructure' },
];

const CyberSecurity = () => {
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
              <Shield className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Cyber Security Services</h1>
            <p className="text-white/85 text-sm md:text-base max-w-2xl mx-auto">
              Protecting your business from cyber threats with advanced, real-time defense.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 max-w-5xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Services</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">What we offer</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="group p-6 md:p-8 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50 hover:border-fiddo-blue/40 dark:hover:border-fiddo-cyan/40 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center mb-4 text-fiddo-blue dark:text-fiddo-cyan">
                    <service.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">{service.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Approach */}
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
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Approach</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Our Security Approach</h2>
            </header>
            <div className="space-y-4">
              {[
                { title: 'Assessment & Planning', desc: 'We assess vulnerabilities and create risk-based security plans.', icon: CheckCircle },
                { title: 'Implementation', desc: 'Deploy layered defenses like firewalls, SIEM, and endpoint protection.', icon: Zap },
                { title: 'Continuous Monitoring', desc: 'Our SOC tracks your environment 24/7 for emerging threats.', icon: Eye },
                { title: 'Incident Response', desc: 'Immediate detection, containment, and recovery after incidents.', icon: AlertTriangle },
              ].map((approach) => (
                <div
                  key={approach.title}
                  className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center shrink-0 text-fiddo-blue dark:text-fiddo-cyan">
                      <approach.icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">{approach.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-gray-400">{approach.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="relative container mx-auto px-4 md:px-6 text-center z-10 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">Ready to Secure Your Business?</h2>
            <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base mb-6 max-w-xl mx-auto">
              Contact us for a free security assessment and see how FIDDO Technology protects digital ecosystems.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold"
            >
              <Link to="/contact">Request Assessment</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CyberSecurity;
