import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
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
              <MessageCircle className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Contact us</h1>
            <p className="text-white/85 text-sm md:text-base">Get in touch with our team.</p>
          </div>
        </section>

        {/* Contact options & Info */}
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Get in touch</p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact us</h2>
                <p className="text-sm text-slate-600 dark:text-gray-400 mb-6">
                  Email us or open a support ticket in our billing system and we&apos;ll get back to you as soon as possible.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold">
                    <a href="mailto:support@fiddotechnology.com">Email us</a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-xl border-slate-200 dark:border-gray-600">
                    <a href="https://fiddotechnology.com/billing/submitticket.php" target="_blank" rel="noopener noreferrer">Open support ticket</a>
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Contact</p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact information</h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/50 dark:bg-gray-800/30">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center shrink-0 text-fiddo-blue dark:text-fiddo-cyan">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Email</h3>
                      <a href="mailto:support@fiddotechnology.com" className="text-sm text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan break-all">support@fiddotechnology.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/50 dark:bg-gray-800/30">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center shrink-0 text-fiddo-blue dark:text-fiddo-cyan">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Phone</h3>
                      <a href="tel:+252614797654" className="text-sm text-slate-600 dark:text-gray-400 hover:text-fiddo-blue dark:hover:text-fiddo-cyan">+252 61 479 7654</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/50 dark:bg-gray-800/30">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-gray-700/80 flex items-center justify-center shrink-0 text-fiddo-blue dark:text-fiddo-cyan">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Location & hours</h3>
                      <p className="text-sm text-slate-600 dark:text-gray-400">Mogadishu, Somalia</p>
                      <p className="text-xs text-slate-500 dark:text-gray-500 mt-1">Mon–Fri 9AM–6PM · Sat 10AM–4PM</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-5 rounded-xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Client area</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">Manage your services and invoices.</p>
                  <Button asChild variant="outline" size="sm" className="rounded-xl border-slate-200 dark:border-gray-600">
                    <a href="https://fiddotechnology.com/billing/clientarea.php">Open client area</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="relative py-10 md:py-12 overflow-hidden bg-slate-50/80 dark:bg-gray-950/80">
          <div className="relative container mx-auto px-4 md:px-6 max-w-4xl z-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-2">Find us</p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Map</h2>
            <div className="rounded-xl overflow-hidden border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/50 shadow-sm" style={{ height: '320px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8195!2d45.3!3d2.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMsKwMDAnMDAuMCJOIDQ1wrAxOCcwMC4wIkU!5e0!3m2!1sen!2s!4v1234567890!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="FIDDO Technology location"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
