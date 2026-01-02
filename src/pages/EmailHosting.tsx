import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Check,
  Mail,
  ShieldCheck,
  Smartphone,
  Calendar,
  Cloud,
  HardDrive,
  Users,
  Zap,
  Award
} from 'lucide-react';

const EmailHosting = () => {
  const orderUrl = 'https://fiddotechnology.com/billing/index.php?rp=/cart/order';

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        {/* 🌐 HERO SECTION */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-[#021943]">
          {/* Tech Pattern (new unique circuit pulse) */}
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"250\" height=\"250\"><g stroke=\"%2306b6d4\" stroke-opacity=\"0.25\" stroke-width=\"0.6\"><path d=\"M0 200 Q80 160 160 200 T320 200\"/><path d=\"M0 220 Q80 180 160 220 T320 220\"/><path d=\"M0 180 Q80 140 160 180 T320 180\"/></g></svg>')",
                backgroundSize: '600px',
              }}
            />
            <div
              className="absolute inset-0 mix-blend-overlay"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), radial-gradient(rgba(14,165,233,0.08) 1px, transparent 1px)",
                backgroundSize: '22px 22px, 30px 30px',
              }}
            />
          </div>

          {/* Hero Content */}
          <div className="relative container mx-auto px-4 text-center z-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-400/40 mb-6">
              <Mail className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Professional Email Hosting
            </h1>
            
            <p className="text-lg text-cyan-100/90 max-w-3xl mx-auto leading-relaxed">
              Branded business email with enterprise-grade security, generous storage, and
              seamless access on every device.
            </p>
          </div>

        </section>

        {/* 📦 PLANS */}
        <section className="relative py-20 bg-gradient-to-b from-[#F8FAFF] via-[#EAF4FF]/40 to-white">
          {/* Background subtle pattern */}
          <div
            className="absolute inset-0 opacity-10 mix-blend-overlay"
            style={{
              backgroundImage: "radial-gradient(rgba(6,182,212,0.12) 1px, transparent 1px)",
              backgroundSize: '26px 26px',
            }}
          />

          <div className="relative container mx-auto px-4 z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#031538]">
                Choose Your Email Plan
              </h2>
              <p className="text-lg text-slate-600">
                Professional email hosting for every scale of business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* BASIC */}
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-all">
                <div className="p-10 flex flex-col">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-4">
                      <Mail className="w-5 h-5" />
                      <span className="font-semibold text-sm uppercase tracking-wide">
                        Basic
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#031538] mb-2">Basic Emails</h3>
                    <div className="mt-6">
                      <span className="text-4xl font-bold text-[#031538]">$1.99</span>
                      <span className="text-gray-500 text-base"> /mo/user</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      99.9% Uptime SLA
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Premium Anti-Virus & Anti-Spam
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      email@your-domain.com
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      10GB Mailbox Size
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Full-Featured Webmail
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Mobile & Desktop Access (IMAP)
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Shared Calendars, Contacts, Tasks
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      CardDAV & CalDAV
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Integrated Portal Page
                    </li>
                  </ul>

                  <a
                    href={orderUrl}
                    className="block w-full text-center font-semibold rounded-xl py-3 bg-gray-100 hover:bg-gray-200 border border-gray-300 transition-all text-slate-900"
                  >
                    Buy Now
                  </a>
                </div>
              </div>

              {/* PROFESSIONAL */}
              <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl border border-blue-500 shadow-lg hover:shadow-2xl transition-all scale-105">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-1.5 rounded-full text-xs font-semibold shadow-md inline-flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>

                <div className="p-10 flex flex-col">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-4">
                      <Award className="w-5 h-5" />
                      <span className="font-semibold text-sm uppercase tracking-wide">
                        Professional
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#031538] mb-2">
                      Professional Emails
                    </h3>
                    <div className="mt-6">
                      <span className="text-4xl font-bold text-[#031538]">$5.00</span>
                      <span className="text-gray-500 text-base"> /mo/user</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      99.9% Uptime SLA
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Premium Anti-Virus & Anti-Spam
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      email@your-domain.com
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      25GB Mailbox Size
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Full-Featured Webmail
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Mobile & Desktop Access (IMAP)
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Shared Calendars, Contacts, Tasks
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      CardDAV & CalDAV
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Integrated Portal Page
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Self-Service Migration Tool
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      25GB Cloud File Storage
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Online Office Suite
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Create / Edit Word Docs
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Create / Edit Spreadsheets
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      Create / Edit PowerPoint
                    </li>
                  </ul>

                  <a
                    href={orderUrl}
                    className="block w-full text-center font-semibold rounded-xl py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white transition-all shadow-md"
                  >
                    Buy Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🌟 WHY CHOOSE US */}
        <section className="relative py-20 bg-gradient-to-br from-white via-[#F8FAFF] to-[#EAF4FF]/60">
          <div className="relative container mx-auto px-4 max-w-6xl z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 text-[#031538]">
              Why Choose Our Email Hosting
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-blue-400 p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <ShieldCheck className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#031538]">Advanced Security</h3>
                <p className="text-slate-600">Enterprise-grade anti-spam, anti-virus protection, and encryption.</p>
              </div>
              <div className="group bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-blue-400 p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <Smartphone className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#031538]">Access Anywhere</h3>
                <p className="text-slate-600">Seamless access on iOS, Android, macOS, Windows, and web.</p>
              </div>
              <div className="group bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-blue-400 p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <Calendar className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#031538]">Collaboration Tools</h3>
                <p className="text-slate-600">Shared calendars, contacts, and tasks for teams.</p>
              </div>
              <div className="group bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-blue-400 p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <Cloud className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#031538]">Cloud Storage</h3>
                <p className="text-slate-600">25GB cloud file storage in Professional plan.</p>
              </div>
              <div className="group bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-blue-400 p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <HardDrive className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#031538]">Generous Mailboxes</h3>
                <p className="text-slate-600">10GB on Basic, 25GB on Professional plan.</p>
              </div>
              <div className="group bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-blue-400 p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <Users className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#031538]">Professional Image</h3>
                <p className="text-slate-600">Custom domain addresses boost credibility.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

    </div>
  );
};

export default EmailHosting;
