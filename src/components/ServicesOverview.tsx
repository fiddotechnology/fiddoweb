import { Shield, Code, Smartphone, Home, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    to: '/services/cyber-security',
    title: 'Cyber Security',
    description: 'Protect your digital assets with enterprise-grade security, monitoring, and incident response.',
    icon: Shield,
  },
  {
    to: '/services/system-development',
    title: 'System Development',
    description: 'Custom software and integrations built for scale, reliability, and your business processes.',
    icon: Code,
  },
  {
    to: '/services/mobile-apps',
    title: 'Mobile App Development',
    description: 'Native and cross-platform apps for iOS and Android. Design, build, and launch with confidence.',
    icon: Smartphone,
  },
  {
    to: '/services/home-automation',
    title: 'Home Automation',
    description: 'Smart home and IoT solutions. Integration, control, and automation for modern living.',
    icon: Home,
  },
];

const ServicesOverview = () => {
  return (
    <section className="relative py-10 md:py-12 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        {/* Section header */}
        <header className="mb-8 md:mb-9">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-3">
            Services
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[2rem] font-bold text-slate-900 dark:text-white tracking-tight mb-3 max-w-2xl">
            Solutions built for your business
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-base md:text-lg max-w-xl">
            From security and software to mobile and IoT — we deliver outcomes that scale.
          </p>
        </header>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map(({ to, title, description, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="group relative flex flex-col rounded-xl border border-slate-200 dark:border-gray-700/60 bg-white dark:bg-gray-800/50 p-6 md:p-7 transition-all duration-200 hover:border-fiddo-blue/40 dark:hover:border-fiddo-cyan/30 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-fiddo-blue/50"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-slate-100 dark:bg-gray-700/80 text-fiddo-blue dark:text-fiddo-cyan mb-5 group-hover:bg-fiddo-blue/10 dark:group-hover:bg-fiddo-cyan/10 group-hover:text-fiddo-blue dark:group-hover:text-fiddo-cyan transition-colors">
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>

              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2 leading-tight">
                {title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed flex-1">
                {description}
              </p>

              {/* Link indicator */}
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-fiddo-blue dark:text-fiddo-cyan">
                Learn more
                <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-0.5 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200" />
              </span>
            </Link>
          ))}
        </div>

        {/* Optional: view all CTA */}
        <div className="mt-10 md:mt-12 text-center">
          <Link
            to="/services/cyber-security"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan transition-colors"
          >
            Explore all services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
