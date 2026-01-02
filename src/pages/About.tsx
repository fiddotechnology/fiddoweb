import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Target, Eye, Award, Building2 } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-[#001F3F] via-[#0A4DA2] to-[#031538]">
          {/* Unified pattern system */}
          <div className="absolute inset-0">
            {/* Cyan glow pulse */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(6,182,212,0.25),transparent_70%)]" />
            {/* Subtle grid lines */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><path d=\"M0 100 H200 M100 0 V200\" stroke=\"%2306b6d4\" stroke-opacity=\"0.12\" stroke-width=\"0.5\"/></svg>')",
                backgroundSize: '360px',
              }}
            />
          </div>

          <div className="relative container mx-auto px-4 text-center z-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 mb-6">
              <Building2 className="w-10 h-10 text-cyan-400" />
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              About FIDDO TECHNOLOGY
            </h1>

            <p className="text-xl text-cyan-200 max-w-2xl mx-auto">
              Your trusted partner in technology solutions since our inception
            </p>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="relative py-20 bg-gradient-to-b from-white via-blue-50/20 to-white overflow-hidden">
          {/* Moving grid */}
          <div
            className="absolute inset-0 opacity-10 animate-[gridFlow_100s_linear_infinite]"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"180\" height=\"180\"><g fill=\"none\" stroke=\"%230A4DA2\" stroke-opacity=\"0.1\" stroke-width=\"1\"><path d=\"M0 90 H180 M90 0 V180\"/></g></svg>')",
              backgroundSize: '280px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-4xl z-10">
            <h2 className="text-4xl font-bold text-center mb-8 text-slate-900">
              Who We Are
            </h2>

            <p className="text-lg text-gray-600 text-center mb-12 leading-relaxed">
              FIDDO TECHNOLOGY is a global technology provider specializing in
              web hosting, domain registration, cybersecurity, software, mobile
              apps, and home automation. Our mission is to deliver reliable,
              innovative, and secure solutions to help businesses and
              individuals succeed in a connected world.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {[
                {
                  icon: Target,
                  title: 'Our Mission',
                  desc: 'To empower businesses with secure and innovative technology that drives sustainable growth.'
                },
                {
                  icon: Eye,
                  title: 'Our Vision',
                  desc: 'To become a globally recognized leader in digital transformation and trusted technology solutions.'
                },
                {
                  icon: Award,
                  title: 'Our Values',
                  desc: 'Innovation, integrity, customer focus, and excellence define how we operate at FIDDO TECHNOLOGY.'
                }
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <item.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="relative py-20 bg-gray-50 overflow-hidden">
          {/* Floating dots pattern */}
          <div
            className="absolute inset-0 opacity-15 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(rgba(6,182,212,0.15) 1px, transparent 1px)",
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-4xl z-10">
            <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
              Why Choose Us
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: 'Expert Team',
                  desc: 'Certified professionals with years of experience in their fields'
                },
                {
                  title: '24/7 Support',
                  desc: 'Always here to help you — anytime, anywhere'
                },
                {
                  title: 'Cutting-Edge Technology',
                  desc: 'We implement the latest technologies and industry best practices'
                },
                {
                  title: 'Competitive Pricing',
                  desc: 'Top-tier services at fair, transparent prices — no hidden fees'
                }
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
                >
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR COMMITMENT */}
        <section className="relative py-20 bg-white overflow-hidden">
          {/* Single moving wave pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"300\"><path d=\"M0 150 Q150 100 300 150 T600 150\" fill=\"none\" stroke=\"%2306b6d4\" stroke-opacity=\"0.25\" stroke-width=\"1.2\"/></svg>')",
              backgroundSize: '800px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-4xl z-10">
            <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
              Our Commitment
            </h2>

            <p className="text-lg text-gray-600 text-center leading-relaxed">
              At FIDDO TECHNOLOGY, we are dedicated to excellence, innovation,
              and client success. Whether you need a reliable hosting solution,
              enterprise-grade cybersecurity, or automation for your business
              and home, we bring expertise and commitment to every project.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
