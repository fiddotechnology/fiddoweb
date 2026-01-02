import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Code, Database, Cloud, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const SystemDevelopment = () => {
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
              <Code className="w-10 h-10 text-cyan-400" />
            </div>
            
            <h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
            >
              Enterprise System Development
            </h1>
            
            <p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-cyan-200 max-w-3xl mx-auto leading-relaxed"
            >
              Custom software solutions built with cutting-edge technology for modern businesses
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="relative py-20 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"180\" height=\"180\"><g fill=\"none\" stroke=\"%230A4DA2\" stroke-opacity=\"0.1\" stroke-width=\"1\"><path d=\"M0 90 H180 M90 0 V180\"/></g></svg>')",
              backgroundSize: '260px',
            }}
          />
          <div className="relative container mx-auto px-4 max-w-6xl z-10">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 text-slate-900"
            >
              Our Development Services
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Code, title: 'Web Applications', desc: 'Scalable web apps using React, Node.js, and modern frameworks' },
                { icon: Database, title: 'Database Solutions', desc: 'Optimized MySQL, PostgreSQL, and MongoDB implementations' },
                { icon: Cloud, title: 'Cloud Architecture', desc: 'AWS, Azure, and GCP cloud infrastructure design' },
                { icon: Cpu, title: 'API Development', desc: 'RESTful and GraphQL APIs for seamless integrations' }
              ].map((service, idx) => (
                <div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group text-center bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all"
                >
                  <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <service.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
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
              className="text-4xl font-bold text-center mb-16 text-slate-900"
            >
              Technology Stack
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['React', 'Node.js', 'TypeScript', 'Python', 'MySQL', 'MongoDB', 'Docker', 'AWS'].map((tech, idx) => (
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

        {/* Development Process */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 text-slate-900"
            >
              Development Process
            </h2>
            
            <div className="space-y-6">
              {[
                { num: 1, title: 'Discovery & Planning', desc: 'Understanding your business requirements, goals, and technical specifications' },
                { num: 2, title: 'Design & Architecture', desc: 'Creating system architecture, database schemas, and user interface designs' },
                { num: 3, title: 'Development', desc: 'Agile development with regular sprints and continuous client feedback' },
                { num: 4, title: 'Testing & Deployment', desc: 'Comprehensive testing, quality assurance, and smooth production deployment' },
                { num: 5, title: 'Support & Maintenance', desc: 'Ongoing support, updates, and system optimization' }
              ].map((step, idx) => (
                <div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-4 bg-gray-50 p-6 rounded-xl border border-gray-200"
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
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#001f3f]">Ready to Build Your Solution?</h2>
              <p className="text-xl mb-8 text-gray-700 max-w-2xl mx-auto">
                Let's discuss your project and create a custom development roadmap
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
                  <Link to="/contact">Book Consultation</Link>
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

export default SystemDevelopment;
