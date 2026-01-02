import { Clock, Shield, Zap, HeadphonesIcon } from 'lucide-react';

const WhyChooseUs = () => {
  return (
    <section className="relative py-20 overflow-hidden bg-white dark:bg-gray-900">
      {/* 🌐 Tech Patterns Layer */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* 1️⃣ Static gradient glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(10,77,162,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(6,182,212,0.3), transparent 40%)",
            filter: 'blur(100px)',
            opacity: 0.9,
          }}
        />

        {/* 2️⃣ Static circuit pattern */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"120\" height=\"120\"><g stroke=\"%230A4DA2\" stroke-width=\"1\" opacity=\"0.3\"><path d=\"M10 10 H110 V110 H10 Z M60 10 V110 M10 60 H110\"/></g></svg>')",
            backgroundSize: '280px',
          }}
        />

        {/* 3️⃣ Static hex pattern */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-multiply"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"70\"><g fill=\"none\" stroke=\"%230ea5e9\" stroke-opacity=\"0.4\" stroke-width=\"1\"><polygon points=\"20,0 60,0 80,35 60,70 20,70 0,35\"/></g></svg>')",
            backgroundSize: '160px',
          }}
        />
      </div>

      {/* 💡 Section Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Why Choose <span className="text-blue-600">FIDDO TECHNOLOGY</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Excellence and innovation in every aspect of our service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="text-center p-6 rounded-2xl bg-white/80 dark:bg-gray-800/50 backdrop-blur border border-blue-100 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative w-20 h-20 mx-auto mb-5">
              {/* Tech glow circle behind icon */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-xl opacity-40" />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">
                <Clock className="w-9 h-9 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              99.9% Uptime
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Reliable hosting infrastructure with industry-leading uptime guarantee
            </p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white/80 dark:bg-gray-800/50 backdrop-blur border border-blue-100 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative w-20 h-20 mx-auto mb-5">
              {/* Tech glow circle behind icon */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-xl opacity-40" />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">
                <HeadphonesIcon className="w-9 h-9 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              24/7 Support
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Round-the-clock expert support whenever you need assistance
            </p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white/80 dark:bg-gray-800/50 backdrop-blur border border-blue-100 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative w-20 h-20 mx-auto mb-5">
              {/* Tech glow circle behind icon */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-xl opacity-40" />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">
                <Zap className="w-9 h-9 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              SSD Storage
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Lightning-fast SSD drives for optimal website performance
            </p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white/80 dark:bg-gray-800/50 backdrop-blur border border-blue-100 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative w-20 h-20 mx-auto mb-5">
              {/* Tech glow circle behind icon */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-xl opacity-40" />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">
                <Shield className="w-9 h-9 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Free SSL
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Complimentary SSL certificates to secure your website
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
