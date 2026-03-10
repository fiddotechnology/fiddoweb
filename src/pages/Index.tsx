import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSlideshow from '@/components/HeroSlideshow';
import DomainSearch from '@/components/DomainSearch';
import HostingPlans from '@/components/HostingPlans';
import GoogleWorkspacePlans from '@/components/GoogleWorkspacePlans';
import ServicesOverview from '@/components/ServicesOverview';
import WhyChooseUs from '@/components/WhyChooseUs';
import OurClients from '@/components/OurClients';
import SectionBackground from '@/components/SectionBackground';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-page-gradient dark:bg-gray-950 overflow-hidden">
      <Header />

      <main className="flex-1 relative">
        {/* Single background for all sections below hero */}
        <div className="absolute inset-0 top-0 left-0 right-0 min-h-full pointer-events-none -z-10">
          <SectionBackground />
        </div>

        <HeroSlideshow />

        {/* Domain Search */}
        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="relative container mx-auto px-4 md:px-6 max-w-6xl z-10">
            <DomainSearch />
          </div>
        </section>

        <HostingPlans />
        <GoogleWorkspacePlans />
        <ServicesOverview />
        <WhyChooseUs />
        <OurClients />

        {/* CTA */}
        <section className="relative py-10 md:py-12 overflow-hidden">
          <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="rounded-2xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/80 dark:bg-gray-800/30 p-6 sm:p-8 md:p-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-3">
                Get started
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
                Ready to get started?
              </h2>
              <p className="text-slate-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
                Join thousands of satisfied customers worldwide. Set up your hosting, domain, or services in minutes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold px-6 py-5 shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
                >
                  <a href="https://fiddotechnology.com/billing" className="inline-flex items-center gap-2">
                    Get started now
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-xl border-slate-300 dark:border-gray-600 text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 font-medium px-6 py-5"
                >
                  <Link to="/contact" className="inline-flex items-center gap-2">
                    Contact us
                  </Link>
                </Button>
              </div>
              <p className="mt-6 text-xs text-slate-500 dark:text-gray-400">
                No credit card required · 24/7 support · 45-day money-back guarantee
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default Index;
