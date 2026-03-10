import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import {
  Mail,
  Cloud,
  Shield,
  Inbox,
  FileText,
  MessageSquare,
  Video,
  Users,
  Archive,
  Smartphone,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const WHMCS_GOOGLE_SUITE_BASE = 'https://fiddotechnology.com/billing/index.php?rp=/store/Google-Suite';

/* Google Workspace-style icon colors (by icon type) */
const iconColors: Record<string, string> = {
  cloud: 'bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400',
  mail: 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400',
  shield: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400',
  inbox: 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400',
  file: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400',
  chat: 'bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400',
  video: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400',
  users: 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300',
  archive: 'bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400',
  device: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400',
  sparkles: 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400',
};

function getIconStyle(iconKey: string): string {
  return iconColors[iconKey] ?? 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300';
}

const plans = [
  {
    id: 'starter',
    name: 'Business Starter GBL',
    orderUrl: `${WHMCS_GOOGLE_SUITE_BASE}/business-starter-gbl`,
    storage: '30 GB',
    storageSub: 'pooled storage per person',
    pricePerUser: 8.4,
    recommended: false,
    features: [
      { icon: Cloud, iconKey: 'cloud', text: '30 GB pooled cloud storage per person' },
      { icon: Mail, iconKey: 'mail', text: 'Secure custom business email (you@your-company.com)' },
      { icon: Shield, iconKey: 'shield', text: 'Security and management controls' },
      { icon: Inbox, iconKey: 'inbox', text: 'Smart inbox by Gmail' },
      { icon: FileText, iconKey: 'file', text: 'Collaborate with Docs, Sheets, Slides & more' },
      { icon: MessageSquare, iconKey: 'chat', text: 'Google Chat' },
      { icon: Video, iconKey: 'video', text: 'Google Meet - video meetings, 100 participants' },
      { icon: Users, iconKey: 'users', text: 'Minimum 1 email account, upgradable' },
    ],
  },
  {
    id: 'standard',
    name: 'Business Standard GBL',
    orderUrl: `${WHMCS_GOOGLE_SUITE_BASE}/business-standard-gbl`,
    storage: '2 TB',
    storageSub: '65x more than Starter',
    pricePerUser: 16.8,
    recommended: true,
    features: [
      { icon: Cloud, iconKey: 'cloud', text: '2 TB pooled cloud storage' },
      { icon: Mail, iconKey: 'mail', text: 'Custom business email + custom layouts & mail merge' },
      { icon: Shield, iconKey: 'shield', text: 'Standard security and management controls' },
      { icon: Inbox, iconKey: 'inbox', text: 'Smart inbox by Gmail' },
      { icon: FileText, iconKey: 'file', text: 'Collaborate with Docs, Sheets, Slides & more' },
      { icon: MessageSquare, iconKey: 'chat', text: 'Google Chat' },
      { icon: Video, iconKey: 'video', text: 'Google Meet - recording, noise cancellation, 150 participants' },
      { icon: Users, iconKey: 'users', text: 'Minimum 1 email account, upgradable' },
    ],
  },
  {
    id: 'plus',
    name: 'Business Plus GBL',
    orderUrl: `${WHMCS_GOOGLE_SUITE_BASE}/business-plus-gbl`,
    storage: '5 TB',
    storageSub: '2.5x more than Standard',
    pricePerUser: 34.8,
    recommended: false,
    features: [
      { icon: Cloud, iconKey: 'cloud', text: '5 TB pooled cloud storage' },
      { icon: Mail, iconKey: 'mail', text: 'Custom business email + eDiscovery' },
      { icon: Shield, iconKey: 'shield', text: 'Enhanced security and management controls' },
      { icon: Inbox, iconKey: 'inbox', text: 'Smart inbox by Gmail' },
      { icon: FileText, iconKey: 'file', text: 'Collaborate with Docs, Sheets, Slides & more' },
      { icon: MessageSquare, iconKey: 'chat', text: 'Google Chat' },
      { icon: Video, iconKey: 'video', text: 'Google Meet - attendance tracking, 500 participants' },
      { icon: Users, iconKey: 'users', text: 'Minimum 1 email account, upgradable' },
      { icon: Archive, iconKey: 'archive', text: 'Vault to retain, archive, and search data' },
      { icon: Smartphone, iconKey: 'device', text: 'Advanced endpoint management' },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plus GBL',
    storage: '5 TB+',
    storageSub: 'or upgrade for more',
    pricePerUser: null,
    recommended: false,
    contactOnly: true,
    features: [
      { icon: Cloud, iconKey: 'cloud', text: 'Unlimited cloud storage (or 5 TB+, upgrade for more)' },
      { icon: Mail, iconKey: 'mail', text: 'Custom business email + S/MIME encryption' },
      { icon: Shield, iconKey: 'shield', text: 'Enhanced security and management controls' },
      { icon: Inbox, iconKey: 'inbox', text: 'Smart inbox by Gmail' },
      { icon: FileText, iconKey: 'file', text: 'Collaborate with Docs, Sheets, Slides & more' },
      { icon: MessageSquare, iconKey: 'chat', text: 'Google Chat' },
      { icon: Video, iconKey: 'video', text: 'Google Meet - in-domain live streaming, 1000 participants' },
      { icon: Users, iconKey: 'users', text: 'Minimum 1 email account, upgradable' },
      { icon: Archive, iconKey: 'archive', text: 'Vault for file archiving, document retention & more' },
      { icon: Smartphone, iconKey: 'device', text: 'Enterprise endpoint management' },
      { icon: Sparkles, iconKey: 'sparkles', text: 'Premium suite with unlimited storage and monitoring tools' },
    ],
  },
];

/* Google-style app icon strip (generic icons with Workspace-like colors) */
const appIcons = [
  { Icon: Mail, color: 'bg-red-500', label: 'Gmail' },
  { Icon: Cloud, color: 'bg-blue-500', label: 'Drive' },
  { Icon: Video, color: 'bg-green-500', label: 'Meet' },
  { Icon: FileText, color: 'bg-blue-600', label: 'Docs' },
  { Icon: FileText, color: 'bg-green-600', label: 'Sheets' },
  { Icon: FileText, color: 'bg-amber-500', label: 'Slides' },
  { Icon: MessageSquare, color: 'bg-sky-500', label: 'Chat' },
];

const EmailHosting = () => {
  const [users, setUsers] = useState(1);
  const minUsers = 1;
  const maxUsers = 999;

  const handleUsersChange = (delta: number) => {
    setUsers((prev) => Math.min(maxUsers, Math.max(minUsers, prev + delta)));
  };

  const formatPrice = (value: number) =>
    value % 1 === 0 ? value.toFixed(0) : value.toFixed(2);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none gradient-mesh" />
      <Header />

      <main className="flex-1">
        {/* Hero - Google Workspace style */}
        <section className="relative py-8 md:py-12 overflow-hidden bg-white dark:bg-gray-900 border-b border-slate-200 dark:border-gray-800">
          <div className="relative container mx-auto px-4 md:px-6 z-10 max-w-4xl text-center">
            <p className="text-sm font-medium text-slate-500 dark:text-gray-400 mb-2">
              Google Workspace
            </p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Try Google Workspace
            </h1>
            {/* App icons strip */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-6">
              {appIcons.map(({ Icon, color, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1"
                  title={label}
                >
                  <div
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-xl ${color} flex items-center justify-center shadow-sm`}
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2} />
                  </div>
                  <span className="text-[10px] md:text-xs text-slate-500 dark:text-gray-400 hidden sm:block">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-slate-600 dark:text-gray-400 text-sm max-w-xl mx-auto">
              Professional email, cloud storage, and collaboration tools. Choose your plan and start with a free trial.
            </p>
          </div>
        </section>

        {/* Pricing controls + cards */}
        <section className="relative py-10 md:py-14 overflow-hidden bg-slate-100 dark:bg-slate-900/50">
          {/* Light mode gradient */}
          <div
            className="absolute inset-0 dark:opacity-0"
            style={{
              background: 'linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 30%, #94a3b8 100%)',
            }}
          />
          {/* Dark mode gradient */}
          <div
            className="absolute inset-0 opacity-0 dark:opacity-100"
            style={{
              background: 'linear-gradient(180deg, #1e293b 0%, #334155 50%, #475569 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%231e293b' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />

          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full max-w-[1600px]">
            {/* User count + billing toggle row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-700 dark:text-gray-300">Users</span>
                <div className="flex items-center rounded-lg border border-slate-200 dark:border-gray-600 bg-white dark:bg-gray-800 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleUsersChange(-1)}
                    disabled={users <= minUsers}
                    className="w-10 h-10 flex items-center justify-center text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Decrease users"
                  >
                    <span className="text-lg font-semibold">−</span>
                  </button>
                  <input
                    type="number"
                    min={minUsers}
                    max={maxUsers}
                    value={users}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!Number.isNaN(v)) setUsers(Math.min(maxUsers, Math.max(minUsers, v)));
                    }}
                    className="w-14 h-10 text-center text-sm font-semibold bg-white dark:bg-gray-800 text-slate-900 dark:text-white border-0 focus:ring-2 focus:ring-blue-500/30 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleUsersChange(1)}
                    disabled={users >= maxUsers}
                    className="w-10 h-10 flex items-center justify-center text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Increase users"
                  >
                    <span className="text-lg font-semibold">+</span>
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-500 dark:text-gray-400">
                Per user per month · Billed monthly
              </p>
            </div>

            {/* Plan cards - 4 parallel, flexible and responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-8 w-full min-w-0">
              {plans.map((plan) => {
                const contactOnly = 'contactOnly' in plan && plan.contactOnly;
                const totalMonthly = plan.pricePerUser != null ? plan.pricePerUser * users : 0;
                const isRecommended = plan.recommended;
                return (
                  <div
                    key={plan.id}
                    className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-200 min-w-0 ${
                      isRecommended
                        ? 'bg-slate-50 dark:bg-gray-800 shadow-xl shadow-slate-300/60 dark:shadow-none ring-2 ring-blue-500 dark:ring-blue-400 lg:-mt-1 lg:mb-1'
                        : 'bg-slate-50 dark:bg-gray-800 shadow-lg shadow-slate-300/50 dark:shadow-none border border-slate-300/90 dark:border-gray-600 hover:shadow-xl hover:border-slate-400 dark:hover:border-gray-500'
                    }`}
                  >
                    {/* Card header with optional badge */}
                    <div
                      className={`px-5 sm:px-6 pt-6 pb-4 ${
                        isRecommended ? 'bg-blue-50/90 dark:bg-blue-950/40' : 'bg-slate-100/80 dark:bg-gray-800/80'
                      }`}
                    >
                      {isRecommended && (
                        <span className="inline-block px-3 py-1 rounded-full bg-blue-500 dark:bg-blue-600 text-white text-xs font-semibold tracking-wide mb-3">
                          Recommended
                        </span>
                      )}
                      <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                        {plan.name}
                      </h3>
                    </div>

                    {/* Pricing block */}
                    <div className="px-5 sm:px-6 py-5 border-b border-slate-200 dark:border-gray-700">
                      {contactOnly ? (
                        <>
                          <p className="text-2xl font-bold text-slate-900 dark:text-white">
                            {"Let" + String.fromCharCode(39) + "s talk"}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-gray-400 mt-2">
                            Custom pricing for your organization
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-gray-500 mb-1">
                            From
                          </p>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
                              ${formatPrice(totalMonthly)}
                            </span>
                            <span className="text-slate-500 dark:text-gray-400 text-sm font-medium">/mo</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-gray-400 mt-2">
                            ${formatPrice(plan.pricePerUser!)} per user per month
                          </p>
                        </>
                      )}
                    </div>

                    {/* CTA */}
                    <div className="px-5 sm:px-6 py-5">
                      {contactOnly ? (
                        <Link
                          to="/contact"
                          className="block w-full text-center font-semibold rounded-xl py-3.5 text-sm transition-colors bg-slate-900 dark:bg-gray-100 hover:bg-slate-800 dark:hover:bg-gray-200 text-white dark:text-slate-900"
                        >
                          Contact
                        </Link>
                      ) : (
                        <a
                          href={'orderUrl' in plan ? plan.orderUrl : '#'}
                          className={`block w-full text-center font-semibold rounded-xl py-3.5 text-sm transition-colors ${
                            isRecommended
                              ? 'bg-blue-500 hover:bg-blue-600 text-white'
                              : 'bg-slate-900 dark:bg-gray-100 hover:bg-slate-800 dark:hover:bg-gray-200 text-white dark:text-slate-900'
                          }`}
                        >
                          Order Now
                        </a>
                      )}
                    </div>

                    {/* Features - Google Workspace style with colored icons */}
                    <div className="flex-1 px-5 sm:px-6 pb-6 min-w-0">
                      <div className="rounded-xl bg-slate-100/90 dark:bg-gray-800 border border-slate-200 dark:border-gray-600 p-4 shadow-sm">
                        {'storage' in plan && plan.storage && (
                          <div className="flex items-baseline gap-2 mb-3 pb-3 border-b border-slate-200/80 dark:border-gray-600">
                            <span className="text-2xl font-bold text-slate-900 dark:text-white">{plan.storage}</span>
                            {'storageSub' in plan && plan.storageSub && (
                              <span className="text-xs text-slate-500 dark:text-gray-400">{plan.storageSub}</span>
                            )}
                          </div>
                        )}
                        <p className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-gray-300 mb-3">
                          <span className={`flex items-center justify-center w-7 h-7 rounded-lg ${getIconStyle('mail')}`}>
                            <Mail className="w-4 h-4" />
                          </span>
                          Google Workspace
                        </p>
                        <ul className="space-y-2.5">
                          {plan.features.map(({ icon: Icon, iconKey, text }) => (
                            <li
                              key={text}
                              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-gray-300"
                            >
                              <span className={`flex items-center justify-center w-7 h-7 rounded-lg shrink-0 mt-0.5 ${getIconStyle(iconKey)}`}>
                                <Icon className="w-4 h-4" />
                              </span>
                              <span className="leading-snug">{text}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-center text-xs text-slate-500 dark:text-gray-400 mt-8">
              All plans include a 14-day free trial. Cancel anytime. Minimum 1 user per account.
            </p>
          </div>
        </section>

        {/* Trust strip */}
        <section className="relative py-8 bg-white dark:bg-gray-900 border-t border-slate-200 dark:border-gray-800">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-600 dark:text-gray-400">
              <span className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-500" />
                Secure & compliant
              </span>
              <span className="flex items-center gap-2">
                <Cloud className="w-5 h-5 text-blue-500" />
                Cloud-first
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Scale with your team
              </span>
            </div>
          </div>
        </section>

        {/* Google Workspace FAQ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-slate-50 dark:bg-gray-900/50 border-t border-slate-200 dark:border-gray-800">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="flex items-center gap-2 mb-8">
              <HelpCircle className="w-6 h-6 text-fiddo-blue dark:text-fiddo-cyan" />
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Google Workspace – Frequently asked questions
              </h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="what-is">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  What is Google Workspace?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  Google Workspace is Google’s suite of cloud productivity and collaboration tools for businesses. It includes Gmail (custom email with your domain), Drive (cloud storage), Meet (video meetings), and Docs, Sheets, Slides, and Chat. You get a professional email like you@yourcompany.com and everything works together in one place.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="domain">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  Can I use my own domain with Google Workspace?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  Yes. With Google Workspace you use your own domain for email (e.g. name@yourcompany.com). We can help you connect your domain when you order. If you don’t have a domain yet, you can register one through us and then use it with Workspace.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="trial">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  Is there a free trial?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  Yes. All Google Workspace plans we offer include a 14-day free trial. You can try Business Starter, Standard, or Plus with no commitment. No credit card is required to start the trial. You can cancel anytime during or after the trial.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="users">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  How many users can I add?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  You need at least one user (one license). After that you can add as many users as you need; pricing is per user per month. You can change the number of users as your team grows or shrinks. Enterprise plans may have different limits — contact us for details.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="plans">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  What’s the difference between Business Starter, Standard, and Plus?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  Business Starter has 30 GB pooled storage and Meet with up to 100 participants. Business Standard gives you 2 TB storage, Meet recording and noise cancellation, and up to 150 participants. Business Plus adds 5 TB storage, Meet with up to 500 participants, Vault for retention and eDiscovery, and advanced endpoint management. All include Gmail, Drive, Docs, Sheets, Slides, and Chat.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="upgrade">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  Can I upgrade or downgrade my plan later?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  Yes. You can upgrade or downgrade between Google Workspace plans. Changes typically apply at the next billing cycle. If you need to switch plans or change user count, contact our support or use your client area and we’ll guide you through it.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="security">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  Is my data secure with Google Workspace?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  Google Workspace is built with strong security: encryption in transit and at rest, 2-step verification, and admin controls for devices and data. Google complies with widely recognized standards and regulations. Business Plus and Enterprise add more controls, including Vault for retention and eDiscovery.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="support">
                <AccordionTrigger className="text-left text-slate-900 dark:text-white font-medium">
                  Do I get support?
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-gray-400">
                  Yes. As a FIDDO Technology customer you get support from us for billing, account setup, and connecting your domain. Google also provides 24/7 support for Google Workspace; you can access help from the Admin console or Google’s help center.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default EmailHosting;
