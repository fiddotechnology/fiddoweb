import { Building2 } from 'lucide-react';

const clients = [
  { src: '/images/Finance%20Logo-C4iGw4_a.png', alt: 'Ministry of Finance Hirshabelle' },
  { src: '/images/galmudug-csc-main-logo.png', alt: 'Galmudug State Civil Service Commission' },
  { src: '/images/galmudugmof.jpg', alt: 'Galmudug State Ministry of Finance' },
  { src: '/images/hir2.png', alt: 'Civil Service Commission of Hirshabelle State' },
  { src: '/images/hirshabelle.png', alt: 'Hirshabelle' },
  { src: '/images/Moict.png', alt: 'Ministry of Information, Culture and Tourism' },
  { src: '/images/somaligov.png', alt: 'Government of Somalia' },
];

const OurClients = () => {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
        <div className="text-center mb-10 md:mb-12">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-fiddo-blue dark:text-fiddo-cyan mb-3">
            <Building2 className="w-4 h-4" />
            Our clients
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Trusted by leading organizations
          </h2>
          <p className="mt-2 text-slate-600 dark:text-gray-400 max-w-xl mx-auto">
            Government ministries and institutions rely on FIDDO Technology for hosting, digital solutions, and support.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
          {clients.map((client) => (
            <div
              key={client.alt}
              className="group relative flex items-center justify-center p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-gray-700/50 bg-slate-50/50 dark:bg-gray-800/30 hover:bg-white dark:hover:bg-gray-800/50 hover:border-slate-300 dark:hover:border-gray-600 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/20 transition-all duration-300"
            >
              <img
                src={client.src}
                alt={client.alt}
                className="max-h-14 sm:max-h-16 w-auto max-w-full object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurClients;
