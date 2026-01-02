import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Home, Lightbulb, Thermometer, Lock, Camera, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomeAutomation = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      <Header />
      
      <main className="flex-1">
        {/* 🏠 HERO SECTION */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-[#031538]">
          {/* Animated glowing pattern background */}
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
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-400/40 mb-6"
            >
              <Home className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
            >
              Home Automation Systems
            </h1>
            
            <p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-cyan-200 max-w-3xl mx-auto leading-relaxed"
            >
              Transform your home into a smart, connected living space with cutting-edge IoT solutions.
            </p>
          </div>
        </section>

        {/* 💡 SMART HOME SOLUTIONS */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-b from-white via-[#F8FAFF] to-[#EAF4FF]/70">
          {/* Animated circuit pattern */}
          <div
            className="absolute inset-0 opacity-10 animate-[patternSlide_100s_linear_infinite]"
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
              className="text-4xl font-bold text-center mb-12 text-slate-900"
            >
              Smart Home Solutions
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { icon: Lightbulb, title: 'Smart Lighting', desc: 'Automated lighting systems with scheduling, dimming, and color control.' },
                { icon: Thermometer, title: 'Climate Control', desc: 'Smart thermostats and HVAC automation for comfort and energy savings.' },
                { icon: Lock, title: 'Security Systems', desc: 'Smart locks, door sensors, and access control systems.' },
                { icon: Camera, title: 'Video Surveillance', desc: 'HD cameras with remote viewing and motion detection.' },
                { icon: Wifi, title: 'Voice Control', desc: 'Integration with Alexa, Google Home, and Siri.' },
                { icon: Home, title: 'Energy Management', desc: 'Monitor and optimize your home’s energy consumption.' }
              ].map((solution, idx) => (
                <div
                  key={solution.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/90 backdrop-blur-sm p-8 rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all"
                >
                  <solution.icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold mb-3 text-slate-900">{solution.title}</h3>
                  <p className="text-gray-600">{solution.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ⚙️ FEATURES & BENEFITS */}
        <section className="relative py-20 overflow-hidden bg-gray-50">
          {/* Subtle animated dot grid */}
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
              className="text-4xl font-bold text-center mb-12 text-slate-900"
            >
              Features & Benefits
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'Remote Control', desc: 'Control your home from anywhere using your smartphone or tablet.' },
                { title: 'Automation Scenes', desc: 'Create custom scenes like “Good Morning” or “Away Mode” with one tap.' },
                { title: 'Energy Savings', desc: 'Reduce utility bills with intelligent automation and scheduling.' },
                { title: 'Enhanced Security', desc: 'Real-time alerts and monitoring for complete peace of mind.' },
                { title: 'Easy Installation', desc: 'Professional installation and setup by our certified technicians.' },
                { title: 'Expandable System', desc: 'Start small and add devices as needed with our modular approach.' }
              ].map((feature, idx) => (
                <div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
                >
                  <h3 className="text-xl font-semibold mb-3 text-slate-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 🔁 HOW IT WORKS */}
        <section className="relative py-20 overflow-hidden bg-white">
          {/* Flowing wave pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"300\"><path d=\"M0 150 Q150 100 300 150 T600 150\" fill=\"none\" stroke=\"%2306b6d4\" stroke-opacity=\"0.25\" stroke-width=\"1.2\"/></svg>')",
              backgroundSize: '800px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-4xl z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-12 text-slate-900"
            >
              How It Works
            </h2>
            
            <div className="space-y-6">
              {[
                { num: 1, title: 'Consultation', desc: 'We assess your home and discuss your automation goals and budget.' },
                { num: 2, title: 'System Design', desc: 'Custom automation plan tailored to your specific needs and preferences.' },
                { num: 3, title: 'Installation', desc: 'Professional installation by certified technicians with minimal disruption.' },
                { num: 4, title: 'Training & Support', desc: 'Comprehensive training and ongoing support to help you get the most from your system.' }
              ].map((step, idx) => (
                <div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start space-x-4 bg-gray-50 p-6 rounded-xl border border-gray-200"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white flex items-center justify-center flex-shrink-0 font-bold shadow-lg">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-900">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 🚀 CTA SECTION */}
        <section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative py-20 overflow-hidden bg-white"
        >
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\"><g fill=\"none\" stroke=\"%23001f3f\" stroke-opacity=\"0.4\" stroke-width=\"1\"><path d=\"M30 0 v60 M0 30 h60\"/></g></svg>')",
              backgroundSize: '60px',
            }}
          />
          <div className="relative container mx-auto px-4 text-center z-10">
            <div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#001f3f]">Ready to Automate Your Home?</h2>
              <p className="text-xl mb-8 text-gray-700 max-w-2xl mx-auto">
                Contact us for a free consultation and personalized quote.
              </p>
              <div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  asChild
                  size="lg"
                  className="bg-[#001f3f] hover:bg-[#002a54] text-white text-lg px-10 py-7 font-semibold shadow-xl"
                >
                  <Link to="/contact">Get a Demo</Link>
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

export default HomeAutomation;
