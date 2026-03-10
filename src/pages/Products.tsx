import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  ExternalLink,
  FileCheck,
  Smartphone,
  GraduationCap,
  BarChart3,
  ArrowRight,
  Check,
  Package,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const products = [
  {
    id: 'fiddox',
    name: 'FIDDOX',
    tagline: 'Level up your game',
    description:
      'Mobile app to buy in-game currency safely and instantly. Support for PUBG UC, Free Fire diamonds, eFootball coins, and other popular games. Secure payments and instant delivery.',
    features: [
      'PUBG UC & Free Fire diamonds',
      'eFootball and other game currencies',
      'Secure payments, instant delivery',
      'Available on mobile',
    ],
    logo: '/images/fiddox1.jpg',
    href: 'https://fiddox.com/',
    cta: 'Visit FIDDOX',
    ctaIcon: ExternalLink,
    secondary: null,
    icon: Smartphone,
    category: 'Mobile app',
  },
  {
    id: 'dugsi',
    name: 'Dugsi',
    tagline: 'School Management System',
    description:
      'All-in-one platform for schools: attendance, grades, timetables, fees, and reports. Built for admins, teachers, and students with role-based access and clear reporting.',
    features: [
      'Attendance, grades & timetables',
      'Fees, invoices & reports',
      'Multi-role access (admin, teacher, student)',
      'Designed for schools of any size',
    ],
    logo: '/images/dugsi.jpg',
    href: 'https://dugsi.so/',
    cta: 'Visit website',
    ctaIcon: ExternalLink,
    secondary: { label: 'Request trial', to: '/contact' },
    icon: GraduationCap,
    category: 'Education',
  },
  {
    id: 'maamulpro',
    name: 'MaamulPro',
    tagline: 'Asset Management System',
    description:
      'Enterprise-grade asset management: track, maintain, and report on assets across sites. Full lifecycle, compliance, and audit trails for organizations.',
    features: [
      'Asset tracking & lifecycle',
      'Maintenance and audits',
      'Reports and compliance',
      'Multi-site support',
    ],
    logo: '/images/maamulpro.png',
    href: null,
    cta: 'Request trial',
    ctaIcon: FileCheck,
    secondary: null,
    icon: BarChart3,
    category: 'Enterprise',
  },
];

const Products = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-950 overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none gradient-mesh" />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-14 md:py-20 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(165deg, #031538 0%, #052466 30%, #0A4DA2 65%, rgba(6,182,212,0.15) 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%23fff' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '48px 48px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 z-10 max-w-4xl text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 border border-white/20 mb-6">
              <Package className="w-6 h-6 text-white" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 mb-3">
              FIDDO Technology
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
              Our Products
            </h1>
            <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Software and applications we build — for gaming, education, and enterprise. Reliable, secure, and built to scale.
            </p>
          </div>
        </section>

        {/* Intro */}
        <section className="relative py-8 md:py-10 bg-white dark:bg-gray-900/50 border-b border-slate-200/80 dark:border-gray-800">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
            <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base">
              Each product is designed to solve real problems with a focus on reliability, security, and ease of use. Choose a product below to learn more or get started.
            </p>
          </div>
        </section>

        {/* Product grid */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-slate-50/90 dark:bg-gray-950/90">
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20h40M20 0v40' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '40px 40px',
            }}
          />
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              {products.map((product) => {
                const CtaIcon = product.ctaIcon;
                const Icon = product.icon;
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col rounded-2xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/80 shadow-sm overflow-hidden transition-all duration-200 hover:shadow-lg hover:border-slate-300/80 dark:hover:border-gray-600/80"
                  >
                    {/* Logo area */}
                    <div className="flex items-center justify-center min-h-[140px] px-6 py-8 bg-slate-50 dark:bg-gray-800/90 border-b border-slate-200/80 dark:border-gray-700/50">
                      <img
                        src={product.logo}
                        alt={product.name}
                        className="max-h-16 w-full max-w-[180px] object-contain"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col p-6 md:p-7">
                      <span className="inline-flex items-center gap-1.5 w-fit rounded-full bg-fiddo-blue/10 dark:bg-fiddo-cyan/10 text-fiddo-blue dark:text-fiddo-cyan text-xs font-semibold px-3 py-1 mb-3">
                        <Icon className="w-3.5 h-3.5" />
                        {product.category}
                      </span>
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
                        {product.name}
                      </h2>
                      <p className="text-sm font-medium text-fiddo-blue dark:text-fiddo-cyan mb-3">
                        {product.tagline}
                      </p>
                      <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                        {product.description}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {product.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-slate-600 dark:text-gray-400"
                          >
                            <Check className="w-4 h-4 text-fiddo-blue dark:text-fiddo-cyan shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-col sm:flex-row gap-3">
                        {product.href ? (
                          <Button
                            asChild
                            className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold px-5 py-2.5 shadow-md inline-flex items-center justify-center gap-2 order-1"
                          >
                            <a href={product.href} target="_blank" rel="noopener noreferrer">
                              <CtaIcon className="w-4 h-4" />
                              {product.cta}
                            </a>
                          </Button>
                        ) : (
                          <Button
                            asChild
                            className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold px-5 py-2.5 shadow-md inline-flex items-center justify-center gap-2 order-1"
                          >
                            <Link to="/contact">
                              <CtaIcon className="w-4 h-4" />
                              {product.cta}
                            </Link>
                          </Button>
                        )}
                        {product.secondary && (
                          <Button
                            asChild
                            variant="outline"
                            className="rounded-xl border-slate-300 dark:border-gray-600 text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800 font-medium order-2"
                          >
                            <Link to={product.secondary.to}>{product.secondary.label}</Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-14 md:py-16 overflow-hidden bg-white dark:bg-gray-900/50 border-t border-slate-200/80 dark:border-gray-800">
          <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Need a trial or custom solution?
            </h2>
            <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base mb-6">
              Request a trial for Dugsi or MaamulPro, or describe your requirements — we’ll respond promptly.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold px-6 py-5 shadow-lg inline-flex items-center justify-center gap-2"
            >
              <Link to="/contact">
                Contact us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
