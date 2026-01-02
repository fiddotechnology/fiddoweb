import { Shield, Code, Smartphone, Home } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Link } from 'react-router-dom';

const ServicesOverview = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* 🧠 Background Layer with Soft Tech Pattern */}
      <div className="absolute inset-0 z-0">
        {/* gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#EAF4FF] to-[#D8E8FF]" />

        {/* tech grid lines */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"140\" height=\"140\"><g stroke=\"%23052466\" stroke-opacity=\"0.15\" stroke-width=\"0.8\"><path d=\"M0 70 H140 M70 0 V140 M35 0 V140 M0 35 H140\"/></g></svg>')",
            backgroundSize: '220px'
          }}
        />

        {/* hex pattern */}
        <div
          className="absolute inset-0 opacity-15 mix-blend-overlay"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"86\"><g fill=\"none\" stroke=\"%230A4DA2\" stroke-opacity=\"0.12\" stroke-width=\"0.8\"><polygon points=\"25,0 75,0 100,43 75,86 25,86 0,43\"/></g></svg>')",
            backgroundSize: '200px'
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* 🧩 Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#031538] mb-3">Our Core Services</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional IT solutions built for innovation and reliability.
          </p>
        </div>

        {/* 🧱 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/services/cyber-security">
            <Card
              className="relative h-full bg-white/80 backdrop-blur-sm border border-blue-100/60 hover:border-blue-300/60 hover:shadow-xl transition-all hover:-translate-y-1 rounded-2xl overflow-hidden group"
            >
              {/* Glow background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-[#0A4DA2] to-[#6EC6FF]" />

              <CardHeader className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-4 border border-blue-100">
                  <Shield className="w-7 h-7 text-[#052466]" />
                </div>
                <CardTitle className="text-lg font-semibold text-[#031538]">Cyber Security</CardTitle>
              </CardHeader>

              <CardContent className="relative z-10">
                <CardDescription className="text-sm text-slate-600 leading-relaxed">
                  Comprehensive security solutions to protect your digital assets from threats.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
          <Link to="/services/system-development">
            <Card
              className="relative h-full bg-white/80 backdrop-blur-sm border border-blue-100/60 hover:border-blue-300/60 hover:shadow-xl transition-all hover:-translate-y-1 rounded-2xl overflow-hidden group"
            >
              {/* Glow background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-[#0A4DA2] to-[#6EC6FF]" />

              <CardHeader className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-4 border border-blue-100">
                  <Code className="w-7 h-7 text-[#052466]" />
                </div>
                <CardTitle className="text-lg font-semibold text-[#031538]">System Development</CardTitle>
              </CardHeader>

              <CardContent className="relative z-10">
                <CardDescription className="text-sm text-slate-600 leading-relaxed">
                  Custom enterprise software solutions tailored to your business needs.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
          <Link to="/services/mobile-apps">
            <Card
              className="relative h-full bg-white/80 backdrop-blur-sm border border-blue-100/60 hover:border-blue-300/60 hover:shadow-xl transition-all hover:-translate-y-1 rounded-2xl overflow-hidden group"
            >
              {/* Glow background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-[#0A4DA2] to-[#6EC6FF]" />

              <CardHeader className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-4 border border-blue-100">
                  <Smartphone className="w-7 h-7 text-[#052466]" />
                </div>
                <CardTitle className="text-lg font-semibold text-[#031538]">Mobile App Development</CardTitle>
              </CardHeader>

              <CardContent className="relative z-10">
                <CardDescription className="text-sm text-slate-600 leading-relaxed">
                  Native and cross-platform mobile applications for iOS and Android.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
          <Link to="/services/home-automation">
            <Card
              className="relative h-full bg-white/80 backdrop-blur-sm border border-blue-100/60 hover:border-blue-300/60 hover:shadow-xl transition-all hover:-translate-y-1 rounded-2xl overflow-hidden group"
            >
              {/* Glow background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-[#0A4DA2] to-[#6EC6FF]" />

              <CardHeader className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-4 border border-blue-100">
                  <Home className="w-7 h-7 text-[#052466]" />
                </div>
                <CardTitle className="text-lg font-semibold text-[#031538]">Home Automation</CardTitle>
              </CardHeader>

              <CardContent className="relative z-10">
                <CardDescription className="text-sm text-slate-600 leading-relaxed">
                  Smart home and IoT solutions for modern living.
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
