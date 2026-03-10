import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HostingPlans from '@/components/HostingPlans';
import { Check, Server } from 'lucide-react';

const SharedHosting = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-950 overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none gradient-mesh" />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-8 md:py-12 overflow-hidden bg-[#031538]">
          <div
            className="absolute inset-0 opacity-95"
            style={{
              background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)',
            }}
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
              <Server className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Web Hosting Plans</h1>
            <p className="text-white/85 text-sm md:text-base max-w-2xl mx-auto">
              Fast, reliable and secure web hosting for every website.
            </p>
          </div>
        </section>

        <HostingPlans />

        {/* Comparison Table */}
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
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Compare</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Compare Hosting Plans</h2>
            </header>
            <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 dark:bg-gray-700/30 border-b border-slate-200/70 dark:border-gray-600/50">
                    <th className="p-4 text-left text-slate-900 dark:text-white font-semibold">Feature</th>
                    <th className="p-4 text-center text-slate-900 dark:text-white font-semibold">Bronze</th>
                    <th className="p-4 text-center text-slate-900 dark:text-white font-semibold">Silver</th>
                    <th className="p-4 text-center text-slate-900 dark:text-white font-semibold">Gold</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 bg-slate-50/40 dark:bg-gray-800/30 hover:bg-slate-50/60 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">SSD Storage</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">30 GB</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">50 GB</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">100 GB</td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 hover:bg-slate-50/40 dark:hover:bg-gray-700/20 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">Bandwidth</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">1 GB</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">Unlimited</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">Unlimited</td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 bg-slate-50/40 dark:bg-gray-800/30 hover:bg-slate-50/60 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">Email Accounts</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">5</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">Unlimited</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">Unlimited</td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 hover:bg-slate-50/40 dark:hover:bg-gray-700/20 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">WordPress Installation</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 bg-slate-50/40 dark:bg-gray-800/30 hover:bg-slate-50/60 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">Free SSL</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 hover:bg-slate-50/40 dark:hover:bg-gray-700/20 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">Free Backups</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 bg-slate-50/40 dark:bg-gray-800/30 hover:bg-slate-50/60 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">Free Migration</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 hover:bg-slate-50/40 dark:hover:bg-gray-700/20 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">LiteSpeed Server</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 bg-slate-50/40 dark:bg-gray-800/30 hover:bg-slate-50/60 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">cPanel</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 hover:bg-slate-50/40 dark:hover:bg-gray-700/20 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">Free Domain</td>
                    <td className="p-4 text-center text-slate-400 dark:text-gray-500">—</td>
                    <td className="p-4 text-center text-slate-400 dark:text-gray-500">—</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 dark:border-gray-600/50 bg-slate-50/40 dark:bg-gray-800/30 hover:bg-slate-50/60 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="p-4 text-slate-900 dark:text-white font-medium">Money-Back Guarantee</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">45 days</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">45 days</td>
                    <td className="p-4 text-center text-slate-600 dark:text-gray-300">45 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative container mx-auto px-4 md:px-6 max-w-3xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">FAQ</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Frequently Asked Questions</h2>
            </header>
            <div className="space-y-4">
              {[
                { q: 'What is web hosting?', a: 'Web hosting makes your website accessible on the internet. We store your files on secure, high-speed servers available 24/7.' },
                { q: 'Do you offer a money-back guarantee?', a: 'Yes, all our plans include a 45-day money-back guarantee — no questions asked.' },
                { q: 'Can I upgrade my plan later?', a: 'Absolutely! You can upgrade anytime through your client area without downtime.' },
                { q: 'What is NVMe SSD storage?', a: 'NVMe SSD storage is ultra-fast modern storage, improving website speed dramatically.' },
              ].map((faq) => (
                <div key={faq.q} className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SharedHosting;
