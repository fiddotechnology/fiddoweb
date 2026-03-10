import {
  Rocket,
  Lock,
  Gem,
  Star,
  Building2,
  HardDrive,
  Infinity,
  Mail,
  Monitor,
  FileStack,
  Globe,
  Zap,
} from 'lucide-react';

const WHMCS_BUSINESS_PLANS_BASE = 'https://fiddotechnology.com/billing/index.php?rp=/store/business-plans';
const plans = [
  {
    name: 'Platinum',
    icon: Gem,
    price: 120,
    badge: null,
    href: `${WHMCS_BUSINESS_PLANS_BASE}/platinum`,
    features: [
      { icon: HardDrive, text: '150 GB SSD Web Space' },
      { icon: Infinity, text: 'Unlimited Bandwidth' },
      { icon: Mail, text: 'Unlimited Mailbox' },
      { icon: Monitor, text: '10 Website' },
      { icon: Lock, text: 'Free SSL Certificate' },
      { icon: FileStack, text: 'Daily Backups Included' },
      { icon: Globe, text: 'cPanel Control Panel' },
      { icon: Zap, text: 'LiteSpeed Server' },
    ],
  },
  {
    name: 'Diamond',
    icon: Star,
    price: 220,
    badge: 'Recommended',
    href: `${WHMCS_BUSINESS_PLANS_BASE}/diamond`,
    features: [
      { icon: HardDrive, text: '250 GB SSD Web Space' },
      { icon: Infinity, text: 'Unlimited Bandwidth' },
      { icon: Mail, text: 'Unlimited Mailbox' },
      { icon: Monitor, text: '15 Website' },
      { icon: Lock, text: 'Free SSL Certificate' },
      { icon: FileStack, text: 'Daily Backups Included' },
      { icon: Globe, text: 'cPanel Control Panel' },
      { icon: Zap, text: 'LiteSpeed Server' },
    ],
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: 300,
    badge: null,
    href: `${WHMCS_BUSINESS_PLANS_BASE}/enterprise`,
    features: [
      { icon: HardDrive, text: '500 GB SSD Web Space' },
      { icon: Infinity, text: 'Unlimited Bandwidth' },
      { icon: Mail, text: 'Unlimited Mailbox' },
      { icon: Monitor, text: 'Unlimited Website' },
      { icon: Lock, text: 'Free SSL Certificate' },
      { icon: FileStack, text: 'Daily Backups Included' },
      { icon: Globe, text: 'cPanel Control Panel' },
      { icon: Zap, text: 'LiteSpeed Server' },
    ],
  },
];

const HostingPlans = () => {
  return (
    <section className="relative py-10 md:py-12 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
        {/* Header card / gradient area */}
        <div className="relative rounded-2xl bg-gradient-to-br from-white to-slate-50 dark:from-gray-800/50 dark:to-gray-900/50 border border-slate-200/80 dark:border-gray-700/50 shadow-lg shadow-slate-200/50 dark:shadow-black/20 p-6 sm:p-8 mb-8 overflow-hidden">
          {/* Soft overlay for depth */}
          <div className="absolute inset-0 overlay-card-shine rounded-2xl" />
          <div
            className="absolute top-0 right-0 w-1/2 h-2/3 opacity-50 rounded-2xl"
            style={{
              background: 'radial-gradient(ellipse 80% 80% at 100% 0%, rgba(10, 77, 162, 0.06), transparent 60%)',
            }}
          />
          <div className="absolute inset-0 overlay-noise rounded-2xl opacity-50" />
          <div className="relative z-10">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-3">
            <Rocket className="w-4 h-4" />
            Get started today
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Start Building Your{' '}
            <span className="text-fiddo-blue dark:text-fiddo-cyan">Website Today!</span>
          </h2>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-t-2xl rounded-b-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50 overflow-hidden transition-all duration-200 ${
                  plan.badge
                    ? 'md:scale-[1.02] shadow-xl shadow-slate-200/50 dark:shadow-black/30 ring-1 ring-fiddo-blue/20 dark:ring-fiddo-cyan/20'
                    : 'shadow-lg shadow-slate-200/30 dark:shadow-black/20 hover:shadow-xl hover:border-slate-300 dark:hover:border-gray-600'
                }`}
              >
                {/* Subtle top gradient overlay on cards */}
                <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none opacity-40" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 100%)' }} />
                {plan.badge && (
                  <div className="absolute top-0 right-0 z-10">
                    <span className="inline-block bg-gradient-to-r from-fiddo-blue to-fiddo-cyan text-white text-xs font-bold px-4 py-2 rounded-bl-xl">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="flex flex-col flex-1 p-6 md:p-7">
                  <div className="text-center mb-5">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-fiddo-blue/10 dark:bg-fiddo-cyan/10 text-fiddo-blue dark:text-fiddo-cyan mb-4">
                      <Icon className="w-7 h-7" strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                    <p className="mt-3">
                      <span className="text-2xl font-bold text-slate-900 dark:text-white">${plan.price}</span>
                    </p>
                  </div>

                  <ul className="space-y-3 mb-6 flex-1">
                    {plan.features.map(({ icon: FeatureIcon, text }) => (
                      <li key={text} className="flex items-center gap-3">
                        <FeatureIcon className="w-5 h-5 text-fiddo-blue dark:text-fiddo-cyan flex-shrink-0" />
                        <span className="text-sm text-slate-600 dark:text-gray-400">{text}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={plan.href}
                    className="flex items-center justify-center w-full py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white shadow-md transition-opacity"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HostingPlans;
