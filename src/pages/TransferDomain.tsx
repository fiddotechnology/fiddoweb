import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRightLeft, CheckCircle, ArrowRight } from 'lucide-react';

const WHMCS_TRANSFER_URL = 'https://fiddotechnology.com/billing/cart.php?a=add&domain=transfer';

const heroStyle = { background: 'linear-gradient(135deg, #031538 0%, #052466 40%, #0A4DA2 80%, rgba(6,182,212,0.3) 100%)' };
const gridStyle = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '48px 48px' };
const sectionGrid = { backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`, backgroundSize: '32px 32px' };

const TransferDomain = () => {
  const [domain, setDomain] = useState('');

  const getTransferUrl = () => {
    const q = domain.trim();
    return q ? `${WHMCS_TRANSFER_URL}&query=${encodeURIComponent(q)}` : WHMCS_TRANSFER_URL;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = getTransferUrl();
  };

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
              <ArrowRightLeft className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Transfer Your Domain</h1>
            <p className="text-white/85 text-sm md:text-base">Move your domain to FIDDO Technology easily</p>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-2xl z-10">
            <div className="p-6 md:p-8 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
              <h2 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Start Domain Transfer</h2>
              <p className="text-sm text-slate-600 dark:text-gray-400 mb-5">You will be taken to our billing system (WHMCS) to complete the transfer and enter your EPP code.</p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-gray-300">Domain name (optional here)</label>
                  <Input
                    type="text"
                    placeholder="example.com"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="w-full rounded-xl border-slate-200 dark:border-gray-600"
                  />
                  <p className="text-xs text-slate-500 dark:text-gray-500 mt-1">Leave blank to choose your domain on the next page.</p>
                </div>
                <Button type="submit" size="lg" className="w-full rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white mb-4">
                  Start Transfer in WHMCS
                </Button>
                <a href={getTransferUrl()}>
                  <Button type="button" variant="outline" size="lg" className="w-full rounded-xl border-slate-200 dark:border-gray-600 flex items-center justify-center gap-2">
                    Browse transfer options
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </form>
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Process</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Transfer Process</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { num: 1, title: 'Unlock Domain', desc: 'Unlock your domain at your current registrar' },
                { num: 2, title: 'Get EPP Code', desc: 'Request authorization code from current registrar' },
                { num: 3, title: 'Initiate Transfer', desc: 'Enter domain and EPP code in our form' },
                { num: 4, title: 'Approve Transfer', desc: 'Confirm via email and wait 5-7 days' },
              ].map((step) => (
                <div key={step.num} className="text-center p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-r from-fiddo-blue to-fiddo-cyan text-white flex items-center justify-center text-lg font-bold mx-auto mb-3">
                    {step.num}
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900/50" />
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-3xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Benefits</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Transfer Benefits</h2>
            </header>
            <div className="space-y-4">
              {[
                { title: 'Free 1-Year Extension', desc: 'Get an additional year added to your domain registration' },
                { title: 'No Downtime', desc: 'Your website remains online during the entire transfer process' },
                { title: 'Transfer Lock Protection', desc: 'Secure your domain with automatic transfer lock after completion' },
                { title: 'Easy Management', desc: 'Manage all your domains from one convenient dashboard' },
              ].map((b) => (
                <div key={b.title} className="flex items-start gap-4 p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/50 dark:bg-gray-800/30">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{b.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={sectionGrid} />
          <div className="relative container mx-auto px-4 md:px-6 max-w-3xl z-10">
            <header className="mb-8 md:mb-9">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">FAQ</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">Transfer FAQs</h2>
            </header>
            <div className="space-y-4">
              {[
                { q: 'How long does a domain transfer take?', a: 'Domain transfers typically take 5-7 days to complete, though this can vary depending on the domain extension.' },
                { q: 'Will my website be down during transfer?', a: 'No, your website will remain fully functional throughout the transfer process.' },
                { q: 'What is an EPP/Authorization code?', a: 'An EPP code is a unique password for your domain that proves you own it and authorize the transfer.' },
              ].map((faq, i) => (
                <div key={i} className="p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">{faq.a}</p>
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

export default TransferDomain;
