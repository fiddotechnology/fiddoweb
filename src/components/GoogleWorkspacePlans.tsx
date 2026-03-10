import { Link } from 'react-router-dom';
import {
  Cloud,
  Mail,
  Shield,
  Inbox,
  FileText,
  MessageSquare,
  Video,
  Users,
  Archive,
  Smartphone,
  Zap,
} from 'lucide-react';

const WHMCS_GOOGLE_SUITE_BASE = 'https://fiddotechnology.com/billing/index.php?rp=/store/Google-Suite';

/* Google Workspace app colors for icons (Gmail red, Drive blue, Meet green, Docs/Sheets/Slides, Chat, etc.) */
const iconColors: Record<string, string> = {
  cloud: 'text-[#4285F4]',      // Drive blue
  mail: 'text-[#EA4335]',       // Gmail red
  shield: 'text-[#5F6368]',    // Security/gray
  inbox: 'text-[#EA4335]',      // Gmail
  file: 'text-[#4285F4]',       // Docs blue
  chat: 'text-[#00C853]',      // Chat green
  video: 'text-[#00897B]',      // Meet teal
  users: 'text-[#34A853]',      // Users green
  archive: 'text-[#A142F4]',    // Vault purple
  device: 'text-[#4285F4]',     // Device blue
};

function getIconBg(key: string): string {
  const map: Record<string, string> = {
    cloud: 'bg-[#4285F4]/10',
    mail: 'bg-[#EA4335]/10',
    shield: 'bg-slate-100 dark:bg-slate-700/50',
    inbox: 'bg-[#EA4335]/10',
    file: 'bg-[#4285F4]/10',
    chat: 'bg-[#00C853]/10',
    video: 'bg-[#00897B]/10',
    users: 'bg-[#34A853]/10',
    archive: 'bg-[#A142F4]/10',
    device: 'bg-[#4285F4]/10',
  };
  return map[key] ?? 'bg-slate-100 dark:bg-slate-700/50';
}

const plans = [
  {
    name: 'Business Starter',
    icon: Cloud,
    price: 8.4,
    priceLabel: '/user/mo',
    badge: null,
    href: `${WHMCS_GOOGLE_SUITE_BASE}/business-starter-gbl`,
    features: [
      { icon: Cloud, key: 'cloud', text: '30 GB pooled cloud storage per person' },
      { icon: Mail, key: 'mail', text: 'Custom business email (you@yourcompany.com)' },
      { icon: Shield, key: 'shield', text: 'Security and management controls' },
      { icon: Inbox, key: 'inbox', text: 'Smart inbox by Gmail' },
      { icon: FileText, key: 'file', text: 'Docs, Sheets, Slides & more' },
      { icon: MessageSquare, key: 'chat', text: 'Google Chat' },
      { icon: Video, key: 'video', text: 'Google Meet – 100 participants' },
      { icon: Users, key: 'users', text: 'From 1 user, upgradable' },
    ],
  },
  {
    name: 'Business Standard',
    icon: Cloud,
    price: 16.8,
    priceLabel: '/user/mo',
    badge: 'Recommended',
    href: `${WHMCS_GOOGLE_SUITE_BASE}/business-standard-gbl`,
    features: [
      { icon: Cloud, key: 'cloud', text: '2 TB pooled cloud storage' },
      { icon: Mail, key: 'mail', text: 'Custom email + mail merge & layouts' },
      { icon: Shield, key: 'shield', text: 'Standard security & management' },
      { icon: Inbox, key: 'inbox', text: 'Smart inbox by Gmail' },
      { icon: FileText, key: 'file', text: 'Docs, Sheets, Slides & more' },
      { icon: MessageSquare, key: 'chat', text: 'Google Chat' },
      { icon: Video, key: 'video', text: 'Google Meet – recording, 150 participants' },
      { icon: Users, key: 'users', text: 'From 1 user, upgradable' },
    ],
  },
  {
    name: 'Business Plus',
    icon: Cloud,
    price: 34.8,
    priceLabel: '/user/mo',
    badge: null,
    href: `${WHMCS_GOOGLE_SUITE_BASE}/business-plus-gbl`,
    features: [
      { icon: Cloud, key: 'cloud', text: '5 TB pooled cloud storage' },
      { icon: Mail, key: 'mail', text: 'Custom email + eDiscovery' },
      { icon: Shield, key: 'shield', text: 'Enhanced security & management' },
      { icon: Inbox, key: 'inbox', text: 'Smart inbox by Gmail' },
      { icon: FileText, key: 'file', text: 'Docs, Sheets, Slides & more' },
      { icon: MessageSquare, key: 'chat', text: 'Google Chat' },
      { icon: Video, key: 'video', text: 'Google Meet – 500 participants' },
      { icon: Users, key: 'users', text: 'From 1 user, upgradable' },
      { icon: Archive, key: 'archive', text: 'Vault – retain & search data' },
      { icon: Smartphone, key: 'device', text: 'Advanced endpoint management' },
    ],
  },
];

const GoogleWorkspacePlans = () => {
  return (
    <section className="relative py-10 md:py-12 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
        {/* Header card – same style as HostingPlans */}
        <div className="relative rounded-2xl bg-gradient-to-br from-white to-slate-50 dark:from-gray-800/50 dark:to-gray-900/50 border border-slate-200/80 dark:border-gray-700/50 shadow-lg shadow-slate-200/50 dark:shadow-black/20 p-6 sm:p-8 mb-8 overflow-hidden">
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
              <Cloud className="w-4 h-4" />
              Google Workspace
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Professional email & collaboration
            </h2>
            <p className="mt-2 text-slate-600 dark:text-gray-400 max-w-2xl">
              Gmail, Drive, Meet, Docs, Sheets, Slides and Chat. Custom business email (you@yourcompany.com), cloud storage, and video meetings – powered by Google.
            </p>
          </div>
        </div>

        {/* Plan cards – same structure as HostingPlans */}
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
                      <span className="text-slate-500 dark:text-gray-400 text-sm font-medium">{plan.priceLabel}</span>
                    </p>
                  </div>

                  <ul className="space-y-3 mb-6 flex-1">
                    {plan.features.map(({ icon: FeatureIcon, key, text }) => (
                      <li key={text} className="flex items-center gap-3">
                        <span className={`flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0 ${getIconBg(key)} ${iconColors[key] ?? 'text-slate-600 dark:text-gray-400'}`}>
                          <FeatureIcon className="w-4 h-4" />
                        </span>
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

        <p className="text-center mt-6">
          <Link
            to="/hosting/email-hosting"
            className="inline-flex items-center gap-2 text-sm font-medium text-fiddo-blue dark:text-fiddo-cyan hover:underline"
          >
            View all Google Workspace plans
            <Zap className="w-4 h-4" />
          </Link>
        </p>
      </div>
    </section>
  );
};

export default GoogleWorkspacePlans;
