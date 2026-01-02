import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRightLeft, CheckCircle, ArrowRight } from 'lucide-react';

const TransferDomain = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-[#031538]">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(6,182,212,0.2),transparent_70%)]" />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><path d=\"M0 100 H200 M100 0 V200\" stroke=\"%2306b6d4\" stroke-opacity=\"0.12\" stroke-width=\"0.5\"/></svg>')",
                backgroundSize: '400px',
              }}
            />
          </div>
          <div className="relative container mx-auto px-4 text-center z-10">
            <div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 mb-6"
            >
              <ArrowRightLeft className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
            >
              Transfer Your Domain
            </h1>
            
            <p className="text-xl text-cyan-200">
              Move your domain to FIDDO TECHNOLOGY easily
            </p>
          </div>
        </section>

        {/* Transfer Form */}
        <section className="relative py-20 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"180\" height=\"180\"><g fill=\"none\" stroke=\"%230A4DA2\" stroke-opacity=\"0.1\" stroke-width=\"1\"><path d=\"M0 90 H180 M90 0 V180\"/></g></svg>')",
              backgroundSize: '260px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-2xl z-10">
            <div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200"
            >
              <h2 className="text-2xl font-bold mb-6 text-slate-900">Start Domain Transfer</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-900">Domain Name</label>
                  <Input 
                    type="text" 
                    placeholder="example.com"
                    className="w-full border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-900">Authorization Code (EPP Code)</label>
                  <Input 
                    type="text" 
                    placeholder="Enter your EPP code"
                    className="w-full border-gray-300"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white mb-4"
                  size="lg"
                >
                  Start Transfer
                </Button>
                
                <a 
                  href="https://fiddotechnology.com/billing/cart.php?a=add&domain=transfer"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    type="button"
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2 border-gray-300 hover:bg-gray-100"
                    size="lg"
                  >
                    Browse Transfer Options
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </form>
            </div>
          </div>
        </section>

        {/* Transfer Process */}
        <section className="relative py-20 bg-gray-50 overflow-hidden">
          <div
            className="absolute inset-0 opacity-15 mix-blend-overlay animate-[floatDots_45s_ease-in-out_infinite]"
            style={{
              backgroundImage: "radial-gradient(rgba(6,182,212,0.15) 1px, transparent 1px)",
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-4xl z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-slate-900"
            >
              Transfer Process
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { num: 1, title: 'Unlock Domain', desc: 'Unlock your domain at your current registrar' },
                { num: 2, title: 'Get EPP Code', desc: 'Request authorization code from current registrar' },
                { num: 3, title: 'Initiate Transfer', desc: 'Enter domain and EPP code in our form' },
                { num: 4, title: 'Approve Transfer', desc: 'Confirm via email and wait 5-7 days' }
              ].map((step, idx) => (
                <div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-lg">
                    {step.num}
                  </div>
                  <h3 className="font-semibold mb-2 text-slate-900">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transfer Benefits */}
        <section className="relative py-20 bg-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"200\"><path d=\"M0 80 Q300 20, 600 80 T1200 80\" fill=\"none\" stroke=\"%2306b6d4\" stroke-width=\"2\" opacity=\"0.3\"/></svg>')",
              backgroundSize: '1400px 300px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-3xl z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-slate-900"
            >
              Transfer Benefits
            </h2>
            
            <div className="space-y-6">
              {[
                { title: 'Free 1-Year Extension', desc: 'Get an additional year added to your domain registration' },
                { title: 'No Downtime', desc: 'Your website remains online during the entire transfer process' },
                { title: 'Transfer Lock Protection', desc: 'Secure your domain with automatic transfer lock after completion' },
                { title: 'Easy Management', desc: 'Manage all your domains from one convenient dashboard' }
              ].map((benefit, idx) => (
                <div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start space-x-4 bg-gray-50 p-6 rounded-xl border border-gray-200"
                >
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 text-slate-900">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transfer FAQs */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-slate-900"
            >
              Transfer FAQs
            </h2>
            
            <div className="space-y-6">
              {[
                { q: 'How long does a domain transfer take?', a: 'Domain transfers typically take 5-7 days to complete, though this can vary depending on the domain extension.' },
                { q: 'Will my website be down during transfer?', a: 'No, your website will remain fully functional throughout the transfer process.' },
                { q: 'What is an EPP/Authorization code?', a: 'An EPP code is a unique password for your domain that proves you own it and authorize the transfer.' }
              ].map((faq, idx) => (
                <div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200"
                >
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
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
