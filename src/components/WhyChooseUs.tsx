import { Clock, Shield, Zap, HeadphonesIcon } from 'lucide-react';

const items = [
  {
    icon: Clock,
    title: '99.9% Uptime',
    description: 'Reliable hosting infrastructure with industry-leading uptime guarantee.',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Round-the-clock expert support whenever you need assistance.',
  },
  {
    icon: Zap,
    title: 'SSD Storage',
    description: 'Lightning-fast SSD drives for optimal website performance.',
  },
  {
    icon: Shield,
    title: 'Free SSL',
    description: 'Complimentary SSL certificates to secure your website.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-10 md:py-12 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
        <header className="mb-8 md:mb-9">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">
            Why us
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">
            Why choose <span className="text-fiddo-blue dark:text-fiddo-cyan">Fiddo Technology</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 max-w-xl text-sm md:text-base">
            Excellence and innovation in every aspect of our service.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col sm:flex-row lg:flex-col gap-4 p-5 md:p-6 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50 hover:border-fiddo-blue/30 dark:hover:border-fiddo-cyan/25 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 dark:bg-gray-700/80 text-fiddo-blue dark:text-fiddo-cyan group-hover:bg-fiddo-blue/10 dark:group-hover:bg-fiddo-cyan/10 transition-colors">
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                  {title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
