import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Layout, Palette, Code, Monitor, Check, Medal, Award, Crown, Zap, Shield, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const WebDesign = () => {
  const packages = [
    {
      id: 1,
      name: 'Bronze Package',
      price: '$300',
      icon: Medal,
      color: 'amber',
      subtitle: 'For startups, freelancers, and small businesses',
      description: 'For startups, freelancers, and small businesses who want a clean and professional website.',
      features: [
        'Up to 5 custom-designed pages (Home, About, Services, Contact, etc.)',
        'Modern, responsive layout (mobile, tablet, and desktop)',
        'Basic on-page SEO (meta tags, titles, sitemap)',
        'Contact form and Google Map integration',
        'Content placement (client-provided text and images)',
        'Standard UI/UX layout with smooth navigation',
        '1 revision round'
      ],
      whyChoose: 'A practical choice for individuals or small companies launching their first website. It delivers professional quality at an affordable price.',
      featured: false
    },
    {
      id: 2,
      name: 'Silver Package',
      price: '$550',
      icon: Award,
      color: 'slate',
      subtitle: 'For growing companies',
      description: 'For growing companies looking for a more dynamic and polished web presence.',
      features: [
        'Up to 10 fully customized pages',
        'Professional UI/UX design (Figma preview before coding)',
        'WordPress or HTML/CSS integration',
        'SEO setup (meta tags, analytics, sitemap)',
        'WhatsApp and email chat integration',
        'Optimized loading speed and caching',
        'Clean, modern visual design aligned with your brand',
        '2 revision rounds'
      ],
      whyChoose: 'Balanced between cost and quality — this plan offers flexibility, elegant design, and improved visibility for businesses expanding online.',
      featured: true
    },
    {
      id: 3,
      name: 'Gold Package',
      price: '$800',
      icon: Crown,
      color: 'yellow',
      subtitle: 'For established brands',
      description: 'For established brands and organizations seeking premium, high-performance design.',
      features: [
        'Up to 15–20 custom-designed pages',
        'Advanced UI/UX design with animations and motion effects',
        'Built using Next.js or WordPress Pro',
        'Design tailored for brand storytelling and engagement',
        'Full SEO structure with keyword optimization',
        'High-speed optimization (90+ PageSpeed target)',
        'Structured content and layout planning',
        '3 revision rounds'
      ],
      whyChoose: 'This package provides a fully customized, high-end digital presence. Perfect for professional brands that need performance, beauty, and long-term scalability.',
      featured: false
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      amber: {
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        icon: 'text-amber-600',
        iconBg: 'bg-amber-100'
      },
      slate: {
        badge: 'bg-slate-100 text-slate-700 border-slate-300',
        icon: 'text-slate-600',
        iconBg: 'bg-slate-100'
      },
      yellow: {
        badge: 'bg-yellow-50 text-yellow-700 border-yellow-200',
        icon: 'text-yellow-600',
        iconBg: 'bg-yellow-100'
      }
    };
    return colors[color as keyof typeof colors];
  };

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
              <Monitor className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
            >
              Web Design & Development
            </h1>
            
            <p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-cyan-200 max-w-3xl mx-auto leading-relaxed"
            >
              Modern, responsive websites that are fast, accessible, and beautiful
            </p>
          </div>
        </section>

        {/* What We Deliver */}
        <section className="relative py-20 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"180\" height=\"180\"><g fill=\"none\" stroke=\"%230A4DA2\" stroke-opacity=\"0.1\" stroke-width=\"1\"><path d=\"M0 90 H180 M90 0 V180\"/></g></svg>')",
              backgroundSize: '260px',
            }}
          />
          <div className="relative container mx-auto px-4 z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 text-slate-900"
            >
              What We Deliver
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { icon: Layout, title: 'Responsive Layouts', desc: 'Pixel-perfect designs that adapt to mobile, tablet, and desktop' },
                { icon: Palette, title: 'Brand-Aligned UI', desc: 'Cohesive visuals, typography, and color systems that reflect your brand' },
                { icon: Code, title: 'Clean, Scalable Code', desc: 'Accessible, SEO-friendly, and high-performance implementations' }
              ].map((item, idx) => (
                <div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all text-center"
                >
                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <item.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-slate-900">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Website Packages */}
        <section className="relative py-20 bg-gray-50 overflow-hidden">
          <div
            className="absolute inset-0 opacity-15 mix-blend-overlay"
            style={{
              backgroundImage: "radial-gradient(rgba(6,182,212,0.15) 1px, transparent 1px)",
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative container mx-auto px-4 z-10">
            <div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Website Design Packages</h2>
              <p className="text-xl text-gray-600">Choose the perfect package for your project</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {packages.map((pkg, index) => {
                const Icon = pkg.icon;
                const colorClasses = getColorClasses(pkg.color);
                
                return (
                  <div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className={`relative bg-white rounded-2xl border transition-all shadow-lg hover:shadow-xl ${
                      pkg.featured 
                        ? 'border-blue-500 scale-105' 
                        : 'border-gray-200'
                    }`}
                  >
                    {pkg.featured && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                        <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="p-8 flex flex-col h-full">
                      {/* Header */}
                      <div className="text-center mb-6">
                        <div 
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${colorClasses.badge} mb-4`}
                        >
                          <Icon className={`w-5 h-5 ${colorClasses.icon}`} />
                          <span className="font-bold text-sm uppercase tracking-wider">{pkg.name.split(' ')[0]}</span>
                        </div>
                        
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                        <p className="text-sm text-gray-600 mb-4">{pkg.subtitle}</p>
                        
                        <div className="mt-4">
                          <span className="text-5xl font-bold text-slate-900">{pkg.price}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-600 mb-6 text-center leading-relaxed">
                        {pkg.description}
                      </p>

                      {/* Features */}
                      <div className="mb-6 flex-1">
                        <h4 className="font-semibold text-slate-900 mb-3">Features:</h4>
                        <ul className="space-y-2">
                          {pkg.features.map((feature, idx) => (
                            <li 
                              key={feature}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 + idx * 0.03 }}
                              className="flex items-start gap-2"
                            >
                              <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Why Choose */}
                      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <h4 className="font-semibold text-slate-900 mb-2 text-sm">Why Choose {pkg.name.split(' ')[0]}:</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">{pkg.whyChoose}</p>
                      </div>

                      {/* CTA Button */}
                      <a
                        href="/contact"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`block w-full text-center font-bold rounded-xl py-4 transition-all ${
                          pkg.featured
                            ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg'
                            : 'bg-gray-100 hover:bg-gray-200 text-slate-900 border border-gray-300'
                        }`}
                      >
                        Get Quote
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 text-slate-900"
            >
              Why Choose FIDDO Technology
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: 'Fast Delivery', desc: 'Quick turnaround times without compromising quality. Get your website up and running in days, not months.' },
                { icon: Shield, title: 'Secure & Reliable', desc: 'Built with security best practices, SSL certificates, and regular backups to protect your digital assets.' },
                { icon: Headphones, title: 'Ongoing Support', desc: 'We don\'t disappear after launch. Enjoy dedicated support and maintenance for your website.' }
              ].map((item, idx) => (
                <div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                    <item.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-20 bg-white"
        >
          <div className="container mx-auto px-4 text-center">
            <div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#001f3f]">Start Your Web Project</h2>
              <p className="text-xl mb-8 text-gray-700 max-w-2xl mx-auto">
                Let's design and build a website that drives results
              </p>
              <div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  asChild
                  size="lg"
                  className="bg-[#001f3f] hover:bg-[#002a54] text-white text-lg px-10 py-7 font-semibold shadow-xl"
                >
                  <Link to="/contact">Request a Proposal</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default WebDesign;
