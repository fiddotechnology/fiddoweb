import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Smartphone, Tablet, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const heroStyle = { background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)' };
const gridStyle = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '48px 48px' };
const sectionGrid = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '32px 32px' };

const platforms = [
  { icon: Smartphone, title: 'iOS Development', desc: 'Native Swift and SwiftUI apps for iPhone and iPad' },
  { icon: Tablet, title: 'Android Development', desc: 'Native Kotlin apps for Android phones and tablets' },
  { icon: Zap, title: 'Cross-Platform', desc: 'Flutter and React Native for both platforms' },
];

const services = [
  { title: 'E-Commerce Apps', desc: 'Shopping apps with payment integration and inventory management' },
  { title: 'Social Networking', desc: 'Community platforms with real-time messaging and content sharing' },
  { title: 'On-Demand Services', desc: 'Uber-like apps for booking and service delivery' },
  { title: 'Enterprise Solutions', desc: 'Custom business apps for workflow management and productivity' },
  { title: 'Health & Fitness', desc: 'Wellness apps with tracking, analytics, and personalized plans' },
  { title: 'IoT Integration', desc: 'Apps that connect and control IoT devices and sensors' },
];

const whyItems = [
  { title: 'User-Centric Design', desc: 'Beautiful, intuitive interfaces that users love, following platform guidelines' },
  { title: 'Performance Optimization', desc: 'Fast, responsive apps optimized for battery life and data usage' },
  { title: 'Security First', desc: 'Built-in security measures to protect user data and prevent vulnerabilities' },
  { title: 'App Store Success', desc: 'Guidance through submission, optimization, and app store marketing' },
];

const MobileApps = () => {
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
              <Smartphone className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Mobile App Development</h1>
            <p className="text-white/85 text-sm md:text-base max-w-2xl mx-auto">Cross-platform mobile applications that deliver exceptional user experiences</p>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 z-10 max-w-4xl">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Platforms</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Platforms We Support</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
              {platforms.map((p) => {
                const Icon = p.icon;
                return (
                <div key={p.title} className="text-center p-6 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center mx-auto mb-4 text-fiddo-blue dark:text-fiddo-cyan">
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{p.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Services</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Our Mobile App Services</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {services.map((s) => (
                <div key={s.title} className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{s.desc}</p>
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
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Stack</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Technology Stack</h2>
            </header>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Node.js'].map((tech) => (
                <div key={tech} className="p-4 rounded-xl text-center border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Why us</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Why Choose Us for Mobile Development</h2>
            </header>
            <div className="space-y-4">
              {whyItems.map((item) => (
                <div key={item.title} className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-[#031538]" style={{ background: 'linear-gradient(135deg, #031538 0%, #052466 50%, #0A4DA2 100%)' }} />
          <div className="relative container mx-auto px-4 md:px-6 text-center z-10 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to Build Your App?</h2>
            <p className="text-white/85 text-sm md:text-base mb-6">Transform your idea into a powerful mobile application</p>
            <Button asChild size="lg" className="rounded-xl bg-gradient-to-r from-fiddo-cyan to-fiddo-blue hover:opacity-95 text-white font-semibold">
              <Link to="/contact">Start Your App Project</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MobileApps;
