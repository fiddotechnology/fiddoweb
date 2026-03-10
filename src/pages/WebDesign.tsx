import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Layout, Palette, Code, Monitor, Check, Medal, Award, Crown, Zap, Shield, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const WHMCS_WEB_DESIGN_BASE = 'https://fiddotechnology.com/billing/index.php?rp=/store/web-design';
const WEB_DESIGN_ORDER_URL = `${WHMCS_WEB_DESIGN_BASE}`;

const WebDesign = () => {
  const packages = [
    {
      id: 1,
      name: 'Bronze Package',
      price: '$300',
      orderUrl: `${WHMCS_WEB_DESIGN_BASE}/bronze-package`,
      icon: Medal,
      color: 'amber',
      subtitle: 'Professional presence for small businesses',
      description: 'A complete, responsive website that establishes your brand online. Ideal for portfolios, local businesses, and startups ready to attract customers.',
      features: [
        'Up to 5 custom-designed pages (Home, About, Services, Contact, plus one)',
        'Fully responsive layout — mobile, tablet, and desktop',
        'On-page SEO basics: meta tags, titles, XML sitemap',
        'Contact form and optional Google Maps integration',
        'Content integration (your copy and images)',
        'Clear UI/UX with intuitive navigation',
        'One round of revisions included'
      ],
      whyChoose: 'Best value for a professional website without compromise. Get a fast, modern site that builds trust and converts visitors into leads.',
      featured: false
    },
    {
      id: 2,
      name: 'Silver Package',
      price: '$550',
      orderUrl: `${WHMCS_WEB_DESIGN_BASE}/silver-package`,
      icon: Award,
      color: 'slate',
      subtitle: 'Growth-ready design for scaling businesses',
      description: 'A polished, multi-page site with design preview and stronger SEO. Perfect for companies expanding their reach and converting more visitors.',
      features: [
        'Up to 10 fully customized pages',
        'UI/UX design with Figma mockup before development',
        'WordPress or custom HTML/CSS implementation',
        'SEO setup: meta tags, analytics, sitemap',
        'WhatsApp and email chat integration',
        'Performance tuning: caching and load optimization',
        'Brand-consistent visuals and typography',
        'Two rounds of revisions included'
      ],
      whyChoose: 'The right balance of scope and investment. Elevate your online presence with a design that reflects your brand and supports growth.',
      featured: true
    },
    {
      id: 3,
      name: 'Gold Package',
      price: '$800',
      orderUrl: `${WHMCS_WEB_DESIGN_BASE}/gold-package`,
      icon: Crown,
      color: 'yellow',
      subtitle: 'Enterprise-grade design and performance',
      description: 'A high-performance, scalable website with advanced UX and SEO. Built for established brands that demand quality and measurable results.',
      features: [
        'Up to 15–20 custom-designed pages',
        'Advanced UI/UX with motion and micro-interactions',
        'Next.js or WordPress Pro implementation',
        'Brand storytelling and conversion-focused layout',
        'Full SEO: keyword strategy and on-page optimization',
        'Performance target: 90+ PageSpeed score',
        'Content and information architecture planning',
        'Three rounds of revisions included'
      ],
      whyChoose: 'A long-term digital asset that performs. Ideal for brands that need a scalable, fast, and professionally maintained website.',
      featured: false
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      amber: {
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        icon: 'text-amber-600',
        iconBg: 'bg-amber-100'
      },
      slate: {
        badge: 'bg-slate-100 text-slate-700 border-slate-300',
        icon: 'text-slate-600',
        iconBg: 'bg-slate-100'
      },
      yellow: {
        badge: 'bg-yellow-50 text-yellow-700 border-yellow-200',
        icon: 'text-yellow-600',
        iconBg: 'bg-yellow-100'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-950 overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none gradient-mesh" />
      <Header />

      <main className="flex-1">
        <section className="relative py-8 md:py-12 overflow-hidden bg-[#031538]">
          <div
            className="absolute inset-0 opacity-95"
            style={{ background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)' }}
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
              <Monitor className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Web Design & Development</h1>
            <p className="text-white/85 text-sm md:text-base max-w-2xl mx-auto">Custom websites built for speed, clarity, and results — from simple brochures to full-scale business sites.</p>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">What we deliver</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">What You Get</h2>
              <p className="text-slate-600 dark:text-gray-400 text-sm mt-2 text-center max-w-xl mx-auto">Every project includes responsive design, clear structure, and standards-based code.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
              {[
                { icon: Layout, title: 'Responsive Layouts', desc: 'Designs that work on every device — mobile, tablet, and desktop — with no loss of clarity or usability.' },
                { icon: Palette, title: 'Brand-Consistent Design', desc: 'Visuals, typography, and color used consistently so your site reinforces your brand identity.' },
                { icon: Code, title: 'Standards-Based Code', desc: 'Accessible, SEO-friendly build that’s fast to load and easy to maintain or extend.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                <div key={item.title} className="group text-center p-6 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center mx-auto mb-4 text-fiddo-blue dark:text-fiddo-cyan">
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{item.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 z-10">
            <header className="text-center mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Packages</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Website Design Packages</h2>
              <p className="text-slate-600 dark:text-gray-400 text-sm mt-2 max-w-xl mx-auto">Fixed-scope packages with clear deliverables. Pick the one that fits your size and goals.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
              {packages.map((pkg) => {
                const Icon = pkg.icon;
                const colorClasses = getColorClasses(pkg.color);
                return (
                  <div
                    key={pkg.id}
                    className={`relative bg-white dark:bg-gray-800/50 rounded-xl border transition-all ${
                      pkg.featured ? 'border-fiddo-blue/50 dark:border-fiddo-cyan/50 ring-2 ring-fiddo-blue/10' : 'border-slate-200/80 dark:border-gray-700/50'
                    }`}
                  >
                    {pkg.featured && (
                      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan" />
                    )}
                    {pkg.featured && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                        <span className="bg-gradient-to-r from-fiddo-blue to-fiddo-cyan text-white px-4 py-1 rounded-full text-xs font-bold">
                          Most Popular
                        </span>
                      </div>
                    )}
                    <div className="p-6 md:p-8 flex flex-col h-full pt-8">
                      <div className="text-center mb-6">
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${colorClasses.badge} mb-3`}>
                          <Icon className={`w-4 h-4 ${colorClasses.icon}`} />
                          <span className="font-bold text-xs uppercase tracking-wider">{pkg.name.split(' ')[0]}</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{pkg.name}</h3>
                        <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">{pkg.subtitle}</p>
                        <div className="mt-2">
                          <span className="text-3xl font-bold text-slate-900 dark:text-white">{pkg.price}</span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-gray-400 mb-5 text-center leading-relaxed">{pkg.description}</p>
                      <div className="mb-5 flex-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm">Features:</h4>
                        <ul className="space-y-2">
                          {pkg.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-slate-600 dark:text-gray-400">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mb-6 p-4 bg-slate-50 dark:bg-gray-700/30 rounded-xl border border-slate-200/80 dark:border-gray-600/50">
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm">Why this package</h4>
                        <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">{pkg.whyChoose}</p>
                      </div>
                      <div className="flex flex-col gap-3">
                        <a
                          href={pkg.orderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`block w-full text-center font-semibold rounded-xl py-3 transition-opacity ${
                            pkg.featured
                              ? 'bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white'
                              : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 border border-slate-900 dark:border-white'
                          }`}
                        >
                          Order Now
                        </a>
                        <Link
                          to="/contact"
                          className="block w-full text-center font-medium rounded-xl py-2.5 text-sm text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-gray-600 hover:border-slate-300 dark:hover:border-gray-500 transition-colors"
                        >
                          Get a custom quote
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 max-w-6xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Why us</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Why Work With Us</h2>
              <p className="text-slate-600 dark:text-gray-400 text-sm mt-2 text-center max-w-xl mx-auto">We combine clear process, modern tech, and support so your project stays on track.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
              {[
                { icon: Zap, title: 'Clear timelines', desc: 'Agreed milestones and delivery dates. No endless back-and-forth — you know when your site goes live.' },
                { icon: Shield, title: 'Secure & maintainable', desc: 'Sites built with security and performance in mind. Optional SSL, backups, and updates so you stay protected.' },
                { icon: Headphones, title: 'Support after launch', desc: 'Post-launch support and maintenance available so your site stays fast, secure, and up to date.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-6 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center mb-4 text-fiddo-blue dark:text-fiddo-cyan">
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="relative container mx-auto px-4 md:px-6 text-center z-10 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">Ready to Start?</h2>
            <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base mb-6">Choose a package and order online, or contact us for a tailored proposal.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button asChild size="lg" className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold w-full sm:w-auto">
                <a href={WEB_DESIGN_ORDER_URL} target="_blank" rel="noopener noreferrer">View packages & order</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl w-full sm:w-auto">
                <Link to="/contact">Request a custom quote</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default WebDesign;
