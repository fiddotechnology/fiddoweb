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
    <div className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      <Header />

      <main className="flex-1">
        {/* 🧠 HERO SECTION */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-[#021943]">
          {/* Dynamic animated gradient + floating grid */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(6,182,212,0.15),transparent_60%)]" />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><path d=\"M0 100 H200 M100 0 V200\" stroke=\"%2306b6d4\" stroke-opacity=\"0.15\" stroke-width=\"0.6\"/></svg>')",
                backgroundSize: '400px',
              }}
            />
          </div>

          <div className="relative container mx-auto px-4 text-center z-10">
            <div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-400/40 mb-6"
            >
              <Shield className="w-10 h-10 text-cyan-400" />
            </div>

            <h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
            >
              Cyber Security Services
            </h1>
            <p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-cyan-200 max-w-3xl mx-auto leading-relaxed"
            >
              Protecting your business from cyber threats with advanced, real-time defense.
            </p>
          </div>
        </section>

        {/* 🔒 SERVICES GRID */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-b from-white via-[#F8FAFF] to-[#EAF4FF]/60">
          {/* Dynamic moving hex pattern */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"140\" height=\"120\"><g fill=\"none\" stroke=\"%230A4DA2\" stroke-opacity=\"0.1\" stroke-width=\"0.8\"><polygon points=\"20,0 120,0 140,60 120,120 20,120 0,60\"/></g></svg>')",
              backgroundSize: '200px',
            }}
          />
          <div className="relative container mx-auto px-4 z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {services.map((service, idx) => (
                <div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white/85 backdrop-blur-sm p-8 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                    <service.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2 text-[#031538]">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ⚙️ SECURITY APPROACH */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-tr from-[#F9FBFF] via-[#EAF4FF]/40 to-white">
          {/* Animated grid + floating dots */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><path d=\"M0 100 H200 M100 0 V200\" stroke=\"%23052466\" stroke-opacity=\"0.15\" stroke-width=\"0.6\"/></svg>')",
                backgroundSize: '240px',
              }}
            />
            <div
              className="absolute inset-0 mix-blend-overlay opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(6,182,212,0.15) 1px, transparent 1px)",
                backgroundSize: '30px 30px',
              }}
            />
          </div>

          <div className="relative container mx-auto px-4 max-w-4xl z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 text-[#031538]"
            >
              Our Security Approach
            </h2>

            <div className="space-y-8">
              {[
                { title: 'Assessment & Planning', desc: 'We assess vulnerabilities and create risk-based security plans.', icon: CheckCircle },
                { title: 'Implementation', desc: 'Deploy layered defenses like firewalls, SIEM, and endpoint protection.', icon: Zap },
                { title: 'Continuous Monitoring', desc: 'Our SOC tracks your environment 24/7 for emerging threats.', icon: Eye },
                { title: 'Incident Response', desc: 'Immediate detection, containment, and recovery after incidents.', icon: AlertTriangle },
              ].map((approach, idx) => (
                <div
                  key={approach.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/90 backdrop-blur-sm p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <approach.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-[#031538]">{approach.title}</h3>
                      <p className="text-gray-600">{approach.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 🚀 CTA SECTION */}
        <section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative py-20 overflow-hidden bg-white"
        >
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\"><g fill=\"none\" stroke=\"%23001f3f\" stroke-opacity=\"0.4\" stroke-width=\"1\"><path d=\"M30 0 v60 M0 30 h60\"/></g></svg>')",
              backgroundSize: '60px',
            }}
          />
          <div className="relative container mx-auto px-4 text-center z-10">
            <div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#001f3f]">Ready to Secure Your Business?</h2>
              <p className="text-xl mb-8 text-gray-700 max-w-2xl mx-auto">
                Contact us for a free security assessment and see how FIDDO Technology protects digital ecosystems.
              </p>
              <div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  asChild
                  size="lg"
                  className="bg-[#001f3f] hover:bg-[#002a54] text-white text-lg px-10 py-7 font-semibold shadow-xl"
                >
                  <Link to="/contact">Request Assessment</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CyberSecurity;
