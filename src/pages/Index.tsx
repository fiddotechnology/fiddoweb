import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSlideshow from '@/components/HeroSlideshow';
import DomainSearch from '@/components/DomainSearch';
import HostingPlans from '@/components/HostingPlans';
import ServicesOverview from '@/components/ServicesOverview';
import WhyChooseUs from '@/components/WhyChooseUs';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import { Button } from '@/components/ui/button';
import {
  ArrowRight, Zap, Shield, Headphones, Globe2
} from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 overflow-hidden">
      <Header />

      <main className="flex-1 relative">
        {/* 🌐 Static Tech Background Layer */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          {/* 1️⃣ Static Gradient Mesh Glow */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 25% 35%, rgba(10,77,162,0.25), transparent 45%), radial-gradient(circle at 80% 70%, rgba(6,182,212,0.3), transparent 40%)",
              filter: 'blur(100px)',
              opacity: 0.9,
            }}
          />

          {/* 2️⃣ Static Circuit Pattern */}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"120\" height=\"120\"><g stroke=\"%230A4DA2\" stroke-width=\"1\" opacity=\"0.3\"><path d=\"M10 10 H110 V110 H10 Z M60 10 V110 M10 60 H110\"/></g></svg>')",
              backgroundSize: '300px',
            }}
          />

          {/* 3️⃣ Static Hex grid overlay */}
          <div
            className="absolute inset-0 opacity-20 mix-blend-multiply"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"70\"><g fill=\"none\" stroke=\"%230ea5e9\" stroke-opacity=\"0.4\" stroke-width=\"1\"><polygon points=\"20,0 60,0 80,35 60,70 20,70 0,35\"/></g></svg>')",
              backgroundSize: '160px',
            }}
          />
        </div>

        {/* 🎥 Hero Slides */}
        <HeroSlideshow />

        {/* 💡 Highlights */}
        <section className="relative py-10">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-white/95 backdrop-blur shadow-sm border border-gray-100 px-4 py-3 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">NVMe SSD</p>
                <p className="text-xs text-gray-600">Ultra-fast storage</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/95 backdrop-blur shadow-sm border border-gray-100 px-4 py-3 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Free SSL</p>
                <p className="text-xs text-gray-600">Secure by default</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/95 backdrop-blur shadow-sm border border-gray-100 px-4 py-3 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
                <Headphones className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">24/7 Support</p>
                <p className="text-xs text-gray-600">Always available</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/95 backdrop-blur shadow-sm border border-gray-100 px-4 py-3 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Global CDN</p>
                <p className="text-xs text-gray-600">Worldwide speed</p>
              </div>
            </div>
          </div>
        </section>

        {/* 🌍 Domain Search */}
        <section className="py-14">
          <div className="container mx-auto px-4 max-w-7xl">
            <DomainSearch />
          </div>
        </section>

        {/* 💽 Hosting Plans */}
        <HostingPlans />

        {/* 🧭 Services */}
        <ServicesOverview />

        {/* 🧩 Why Choose Us */}
        <WhyChooseUs />

        {/* 🚀 CTA */}
        <section className="relative py-16 bg-white text-center overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(rgba(14,165,233,0.25) 1px, transparent 1px), radial-gradient(rgba(37,99,235,0.15) 1px, transparent 1px)",
              backgroundSize: '24px 24px, 34px 34px',
              backgroundPosition: '0 0, 12px 12px',
            }}
          />
          <div className="relative z-10 container mx-auto px-4">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Ready to Get Started?</h2>
            <p className="text-lg text-gray-600 mb-6">Join thousands of satisfied customers worldwide</p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-lg px-8 py-6 font-semibold shadow-xl"
            >
              <a href="https://fiddotechnology.com/billing" className="inline-flex items-center gap-2">
                Get Started Now
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default Index;
