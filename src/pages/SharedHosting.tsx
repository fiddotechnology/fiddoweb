import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HostingPlans from '@/components/HostingPlans';
import { Check, Server } from 'lucide-react';

const SharedHosting = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        {/* 🌐 Hero Section with Modern Gradient + Tech Pattern */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-[#021943]">
          {/* Tech Pattern Background */}
          <div className="absolute inset-0 opacity-15">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><g stroke=\"%2306b6d4\" stroke-opacity=\"0.2\" stroke-width=\"0.6\"><path d=\"M0 100 Q50 50 100 100 T200 100\"/><path d=\"M0 120 Q50 70 100 120 T200 120\"/><path d=\"M0 80 Q50 30 100 80 T200 80\"/></g></svg>')",
                backgroundSize: '400px',
              }}
            />
          </div>

          <div className="relative container mx-auto px-4 text-center z-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-400/40 mb-6">
              <Server className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Web Hosting Plans
            </h1>
            
            <p className="text-lg text-cyan-100/90 max-w-2xl mx-auto">
              Fast, reliable and secure web hosting for every website.
            </p>
          </div>

        </section>

        {/* Hosting Plans Section */}
        <HostingPlans />

        {/* 📊 Comparison Table Section with Pattern */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-b from-[#F9FBFF] via-[#EAF4FF]/50 to-white">
          {/* Subtle pattern layer */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"160\" height=\"160\"><path d=\"M0 80 H160 M80 0 V160\" stroke=\"%23052466\" stroke-opacity=\"0.15\" stroke-width=\"0.7\"/></svg>')",
              backgroundSize: '240px'
            }}
          />

          <div className="relative container mx-auto px-4 max-w-6xl z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 text-[#031538]">
              Compare Hosting Plans
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200/70">
                    <th className="p-4 text-left text-[#031538] font-semibold">Feature</th>
                    <th className="p-4 text-center text-[#031538] font-semibold">🥉 Bronze</th>
                    <th className="p-4 text-center text-[#031538] font-semibold">🥈 Silver</th>
                    <th className="p-4 text-center text-[#031538] font-semibold">🥇 Gold</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">SSD Storage</td>
                    <td className="p-4 text-center"><span className="text-slate-700">30 GB</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">50 GB</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">100 GB</span></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-white/90 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">Bandwidth</td>
                    <td className="p-4 text-center"><span className="text-slate-700">1 GB</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">Unlimited</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">Unlimited</span></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">Email Accounts</td>
                    <td className="p-4 text-center"><span className="text-slate-700">5</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">Unlimited</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">Unlimited</span></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-white/90 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">WordPress Installation</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">Free SSL</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-white/90 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">Free Backups</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">Free Migration</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-white/90 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">LiteSpeed Server</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">cPanel</td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-white/90 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">Free Domain</td>
                    <td className="p-4 text-center"><span className="text-gray-400">-</span></td>
                    <td className="p-4 text-center"><span className="text-gray-400">-</span></td>
                    <td className="p-4 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/40 hover:bg-cyan-50/40 transition-all">
                    <td className="p-4 text-[#031538] font-medium">Money-Back Guarantee</td>
                    <td className="p-4 text-center"><span className="text-slate-700">45 days</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">45 days</span></td>
                    <td className="p-4 text-center"><span className="text-slate-700">45 days</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ❓ FAQ Section */}
        <section className="relative py-20 bg-gradient-to-br from-white via-[#F8FAFF] to-[#EAF4FF]/60">
          <div className="relative container mx-auto px-4 max-w-3xl z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#031538]">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold mb-2 text-[#031538]">What is web hosting?</h3>
                <p className="text-slate-600 leading-relaxed">Web hosting makes your website accessible on the internet. We store your files on secure, high-speed servers available 24/7.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold mb-2 text-[#031538]">Do you offer a money-back guarantee?</h3>
                <p className="text-slate-600 leading-relaxed">Yes, all our plans include a 45-day money-back guarantee — no questions asked.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold mb-2 text-[#031538]">Can I upgrade my plan later?</h3>
                <p className="text-slate-600 leading-relaxed">Absolutely! You can upgrade anytime through your client area without downtime.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold mb-2 text-[#031538]">What is NVMe SSD storage?</h3>
                <p className="text-slate-600 leading-relaxed">NVMe SSD storage is ultra-fast modern storage, improving website speed dramatically.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SharedHosting;
