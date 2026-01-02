import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Smartphone, Tablet, Watch, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const MobileApps = () => {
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
              <Smartphone className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
            >
              Mobile App Development
            </h1>
            
            <p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-cyan-200 max-w-3xl mx-auto"
            >
              Cross-platform mobile applications that deliver exceptional user experiences
            </p>
          </div>
        </section>

        {/* Platforms We Support */}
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
              className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900"
            >
              Platforms We Support
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: Smartphone, title: 'iOS Development', desc: 'Native Swift and SwiftUI apps for iPhone and iPad' },
                { icon: Tablet, title: 'Android Development', desc: 'Native Kotlin apps for Android phones and tablets' },
                { icon: Zap, title: 'Cross-Platform', desc: 'Flutter and React Native for both platforms' }
              ].map((platform, idx) => (
                <div
                  key={platform.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all text-center"
                >
                  <platform.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-slate-900">{platform.title}</h3>
                  <p className="text-gray-600">{platform.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Mobile App Services */}
        <section className="relative py-20 bg-gray-50 overflow-hidden">
          <div
            className="absolute inset-0 opacity-15 mix-blend-overlay"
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
              Our Mobile App Services
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'E-Commerce Apps', desc: 'Shopping apps with payment integration and inventory management' },
                { title: 'Social Networking', desc: 'Community platforms with real-time messaging and content sharing' },
                { title: 'On-Demand Services', desc: 'Uber-like apps for booking and service delivery' },
                { title: 'Enterprise Solutions', desc: 'Custom business apps for workflow management and productivity' },
                { title: 'Health & Fitness', desc: 'Wellness apps with tracking, analytics, and personalized plans' },
                { title: 'IoT Integration', desc: 'Apps that connect and control IoT devices and sensors' }
              ].map((service, idx) => (
                <div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
                >
                  <h3 className="text-lg font-semibold mb-2 text-slate-900">{service.title}</h3>
                  <p className="text-gray-600">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-slate-900"
            >
              Technology Stack
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Node.js'].map((tech, idx) => (
                <div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl text-center border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all"
                >
                  <p className="font-semibold text-slate-900">{tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us for Mobile Development */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12 text-slate-900"
            >
              Why Choose Us for Mobile Development
            </h2>
            
            <div className="space-y-4">
              {[
                { title: 'User-Centric Design', desc: 'Beautiful, intuitive interfaces that users love, following platform guidelines' },
                { title: 'Performance Optimization', desc: 'Fast, responsive apps optimized for battery life and data usage' },
                { title: 'Security First', desc: 'Built-in security measures to protect user data and prevent vulnerabilities' },
                { title: 'App Store Success', desc: 'Guidance through submission, optimization, and app store marketing' }
              ].map((item, idx) => (
                <div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
                >
                  <h3 className="text-lg font-semibold mb-2 text-slate-900">{item.title}</h3>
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
          className="py-20 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900"
        >
          <div className="container mx-auto px-4 text-center">
            <div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to Build Your App?</h2>
              <p className="text-xl mb-8 text-cyan-200 max-w-2xl mx-auto">
                Transform your idea into a powerful mobile application
              </p>
              <div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-lg px-10 py-7 font-semibold shadow-xl"
                >
                  <Link to="/contact">Start Your App Project</Link>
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

export default MobileApps;
