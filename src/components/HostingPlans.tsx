import { Medal, Award, Crown, Check } from 'lucide-react';

const HostingPlans = () => {

  return (
    <section
      className="relative py-20 bg-gradient-to-br from-white via-blue-50/30 to-white overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(59,130,246,0.18) 1px, transparent 1px), radial-gradient(rgba(14,165,233,0.12) 1px, transparent 1px)",
          backgroundSize: '22px 22px, 30px 30px',
          backgroundPosition: '0 0, 12px 12px',
        }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">FIDDO Hosting Plans</h2>
          <p className="text-xl text-gray-600">Choose the perfect plan for your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Bronze Plan */}
          <div className="relative bg-white rounded-2xl border border-gray-200 transition-all shadow-lg hover:shadow-xl">
            <div className="p-8 flex flex-col h-full">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-amber-50 text-amber-700 border-amber-200 mb-4">
                  <Medal className="w-5 h-5 text-amber-600" />
                  <span className="font-bold text-sm uppercase tracking-wider">Bronze</span>
                </div>
                
                <div className="mt-6">
                  <span className="text-5xl font-bold text-slate-900">$120</span>
                  <span className="text-gray-600 text-lg">/yr</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">30 GB NVMe SSD Disk Space</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">1 GB Bandwidth</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">5 Email Accounts</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">1-Click WordPress Installation</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free SSL Certificates</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free Website Migration</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free Daily Backups (worth $21.06)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">LiteSpeed Webserver</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">cPanel Control Panel</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">45-Day Money-Back Guarantee</span>
                </li>
              </ul>

              {/* CTA Button */}
              <a
                href="https://fiddotechnology.com/billing/index.php?rp=/store/shared-hosting/bronze"
                className="block w-full text-center font-bold rounded-xl py-4 transition-all bg-gray-100 hover:bg-gray-200 text-slate-900 border border-gray-300"
              >
                Order Now
              </a>
            </div>
          </div>

          {/* Silver Plan */}
          <div className="relative bg-white rounded-2xl border border-blue-500 scale-105 transition-all shadow-lg hover:shadow-xl">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                Most Popular
              </span>
            </div>
            
            <div className="p-8 flex flex-col h-full">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-slate-100 text-slate-700 border-slate-300 mb-4">
                  <Award className="w-5 h-5 text-slate-600" />
                  <span className="font-bold text-sm uppercase tracking-wider">Silver</span>
                </div>
                
                <div className="mt-6">
                  <span className="text-5xl font-bold text-slate-900">$220</span>
                  <span className="text-gray-600 text-lg">/yr</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">50 GB NVMe SSD Disk Space</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited Bandwidth</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited Email Accounts</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">1-Click WordPress Installation</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free SSL Certificates</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free Migrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free Daily Backups (worth $21.06)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">LiteSpeed Webserver</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">cPanel Control Panel</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">45-Day Money-Back Guarantee</span>
                </li>
              </ul>

              {/* CTA Button */}
              <a
                href="https://fiddotechnology.com/billing/index.php?rp=/store/shared-hosting/silver"
                className="block w-full text-center font-bold rounded-xl py-4 transition-all bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg"
              >
                Order Now
              </a>
            </div>
          </div>

          {/* Gold Plan */}
          <div className="relative bg-white rounded-2xl border border-gray-200 transition-all shadow-lg hover:shadow-xl">
            <div className="p-8 flex flex-col h-full">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-yellow-50 text-yellow-700 border-yellow-200 mb-4">
                  <Crown className="w-5 h-5 text-yellow-600" />
                  <span className="font-bold text-sm uppercase tracking-wider">Gold</span>
                </div>
                
                <div className="mt-6">
                  <span className="text-5xl font-bold text-slate-900">$300</span>
                  <span className="text-gray-600 text-lg">/yr</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">100 GB NVMe SSD Disk Space</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited Bandwidth</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Unlimited Email Accounts</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">1-Click WordPress Installation</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free Domain Registration/Transfer</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free SSL Certificates</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free Migrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Free Daily Backups (worth $21.06)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">LiteSpeed Webserver</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">cPanel Control Panel</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">45-Day Money-Back Guarantee</span>
                </li>
              </ul>

              {/* CTA Button */}
              <a
                href="https://fiddotechnology.com/billing/index.php?rp=/store/shared-hosting/golf"
                className="block w-full text-center font-bold rounded-xl py-4 transition-all bg-gray-100 hover:bg-gray-200 text-slate-900 border border-gray-300"
              >
                Order Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HostingPlans;
