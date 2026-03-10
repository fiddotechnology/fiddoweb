import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Home, Lightbulb, Thermometer, Lock, Camera, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';

const heroStyle = { background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)' };
const gridStyle = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '48px 48px' };
const sectionGrid = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '32px 32px' };

const solutions = [
  { icon: Lightbulb, title: 'Smart Lighting', desc: 'Automated lighting systems with scheduling, dimming, and color control.' },
  { icon: Thermometer, title: 'Climate Control', desc: 'Smart thermostats and HVAC automation for comfort and energy savings.' },
  { icon: Lock, title: 'Security Systems', desc: 'Smart locks, door sensors, and access control systems.' },
  { icon: Camera, title: 'Video Surveillance', desc: 'HD cameras with remote viewing and motion detection.' },
  { icon: Wifi, title: 'Voice Control', desc: 'Integration with Alexa, Google Home, and Siri.' },
  { icon: Home, title: 'Energy Management', desc: "Monitor and optimize your home's energy consumption." },
];

const features = [
  { title: 'Remote Control', desc: 'Control your home from anywhere using your smartphone or tablet.' },
  { title: 'Automation Scenes', desc: 'Create custom scenes like "Good Morning" or "Away Mode" with one tap.' },
  { title: 'Energy Savings', desc: 'Reduce utility bills with intelligent automation and scheduling.' },
  { title: 'Enhanced Security', desc: 'Real-time alerts and monitoring for complete peace of mind.' },
  { title: 'Easy Installation', desc: 'Professional installation and setup by our certified technicians.' },
  { title: 'Expandable System', desc: 'Start small and add devices as needed with our modular approach.' },
];

const steps = [
  { num: 1, title: 'Consultation', desc: 'We assess your home and discuss your automation goals and budget.' },
  { num: 2, title: 'System Design', desc: 'Custom automation plan tailored to your specific needs and preferences.' },
  { num: 3, title: 'Installation', desc: 'Professional installation by certified technicians with minimal disruption.' },
  { num: 4, title: 'Training & Support', desc: 'Comprehensive training and ongoing support to help you get the most from your system.' },
];

const HomeAutomation = () => {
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
              <Home className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Home Automation Systems</h1>
            <p className="text-white/85 text-sm md:text-base max-w-2xl mx-auto">Transform your home into a smart, connected living space with cutting-edge IoT solutions.</p>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-6xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Solutions</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Smart Home Solutions</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {solutions.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="p-6 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center mb-4 text-fiddo-blue dark:text-fiddo-cyan">
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Benefits</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Features & Benefits</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {features.map((f) => (
                <div key={f.title} className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{f.desc}</p>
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
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">How It Works</h2>
            </header>
            <div className="space-y-4">
              {steps.map((step) => (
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
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">Ready to Automate Your Home?</h2>
            <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base mb-6">Contact us for a free consultation and personalized quote.</p>
            <Button asChild size="lg" className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold">
              <Link to="/contact">Get a Demo</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomeAutomation;
