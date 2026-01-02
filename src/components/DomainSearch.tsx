import { useState, useEffect } from 'react';
import { Search, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { whmcsService, WHMCSDomain } from '../services/whmcs';

// 🔷 Tech Background Layer (lightweight but animated)
const TechPattern = () => (
  <div className="absolute inset-0 -z-10 overflow-hidden rounded-3xl">
    {/* glowing mesh gradients */}
    <div
      className="absolute inset-0 animate-[pulse_12s_ease-in-out_infinite]"
      style={{
        background:
          "radial-gradient(circle at 25% 30%, rgba(10,77,162,0.25), transparent 45%), radial-gradient(circle at 80% 70%, rgba(6,182,212,0.3), transparent 45%)",
        filter: 'blur(100px)',
        opacity: 0.7,
      }}
    />
    {/* subtle circuit lines */}
    <div
      className="absolute inset-0 opacity-25 animate-[slide_45s_linear_infinite]"
      style={{
        backgroundImage:
          "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><g stroke=\"%230A4DA2\" stroke-width=\"1\" opacity=\"0.2\"><path d=\"M20 20 H180 V180 H20 Z M100 20 V180 M20 100 H180\"/></g></svg>')",
        backgroundSize: '260px',
      }}
    />
    {/* floating hex grid */}
    <div
      className="absolute inset-0 opacity-15 mix-blend-multiply animate-[float_18s_ease-in-out_infinite]"
      style={{
        backgroundImage:
          "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"70\"><g fill=\"none\" stroke=\"%2306B6D4\" stroke-opacity=\"0.35\" stroke-width=\"1\"><polygon points=\"20,0 60,0 80,35 60,70 20,70 0,35\"/></g></svg>')",
        backgroundSize: '160px',
      }}
    />
  </div>
);

const DomainSearch = () => {
  const [domain, setDomain] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<WHMCSDomain[]>([]);
  const [domainPricing, setDomainPricing] = useState<any>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    loadDomainPricing();
  }, []);

  const loadDomainPricing = async () => {
    try {
      const pricing = await whmcsService.getDomainPricing();
      setDomainPricing(pricing);
    } catch (error) {
      console.error('Failed to load domain pricing:', error);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    setIsSearching(true);
    setSearchResults([]);
    setSearchError(null);
    
    try {
      const results = await whmcsService.checkDomainAvailability(domain);
      if (results && results.length > 0) {
        setSearchResults(results);
      } else {
        setSearchError('No results found. Please try a different domain name.');
      }
    } catch (error: any) {
      console.error('Domain search failed:', error);
      // If API fails, redirect to WHMCS domain checker page
      if (error?.message === 'REDIRECT' || !error?.message) {
        // Small delay to show loading state before redirect
        setTimeout(() => {
          window.location.href = `https://fiddotechnology.com/billing/domainchecker.php?domain=${encodeURIComponent(domain)}`;
        }, 500);
      } else {
        setSearchError('Unable to check domain availability. Please try again or visit our domain checker page.');
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleAddToCart = (domainName: string) => {
    whmcsService.redirectToDomainRegister(domainName);
  };

  const fallbackTlds = [
    { tld: '.com', price: '$12.99/yr' },
    { tld: '.net', price: '$14.99/yr' },
    { tld: '.org', price: '$13.99/yr' },
    { tld: '.so', price: '$24.99/yr' },
  ];

  const extractPrice = (value: any) => {
    if (typeof value === 'string') return `$${value}/yr`;
    if (typeof value === 'number') return `$${value}/yr`;
    if (value?.register) {
      const firstKey = Object.keys(value.register)[0];
      if (firstKey) return `$${value.register[firstKey]}/yr`;
    }
    return 'Custom pricing';
  };

  const popularTlds = domainPricing
    ? Object.entries(domainPricing)
        .slice(0, 4)
        .map(([tld, price]: [string, any]) => ({
          tld: `.${tld}`,
          price: extractPrice(price),
        }))
    : fallbackTlds;

  return (
    <section className="relative overflow-hidden rounded-3xl shadow-lg border border-blue-100 bg-white/90 backdrop-blur-md w-full">
      <TechPattern />

      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 p-6 sm:p-8 lg:p-10">
        {/* Left */}
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            Domain Search
          </span>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">
            Looking for a Premium Domain Name?
          </h3>
          <p className="mt-2 text-gray-600 text-sm max-w-md mx-auto lg:mx-0">
            Get instant recommendations and secure your domain with FIDDO Technology’s reliable infrastructure.
          </p>
          <ul className="mt-4 flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              No more juggling tools
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              Instant secure checkout
            </li>
          </ul>
        </div>

        {/* Right */}
        <div className="flex-1 w-full max-w-2xl">
          <h4 className="text-xl font-semibold text-gray-900 text-center lg:text-left">
            Choose Your Domain Today!
          </h4>
          <form
            onSubmit={handleSearch}
            className="mt-4 flex flex-col md:flex-row gap-3 items-center justify-center"
          >
            <div className="flex-1 relative w-full">
              <Input
                type="text"
                placeholder="yourbrand.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full pl-11 pr-4 py-4 text-base bg-gray-50 border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={isSearching}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold px-8 py-5 rounded-xl"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Checking
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Search
                </>
              )}
            </Button>
          </form>

          {/* TLD Buttons */}
          <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-4">
            {popularTlds.map((item) => (
              <button
                key={item.tld}
                type="button"
                onClick={() => setDomain(`yourbrand${item.tld}`)}
                className="rounded-xl border border-gray-200 bg-white/90 px-5 py-3 text-left shadow-sm hover:border-blue-400 hover:shadow-md transition-all min-w-[100px] backdrop-blur-sm"
              >
                <div className="text-base font-semibold text-slate-900">{item.tld}</div>
                <div className="text-xs text-gray-500">{item.price}</div>
              </button>
            ))}
          </div>

          {/* Error Message */}
          {searchError && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-700">{searchError}</p>
              <a
                href={`https://fiddotechnology.com/billing/domainchecker.php?domain=${encodeURIComponent(domain)}`}
                className="mt-2 inline-block text-sm text-red-600 hover:text-red-800 underline"
              >
                Try WHMCS Domain Checker →
              </a>
            </div>
          )}

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="mt-6 space-y-3">
              <h5 className="text-sm font-semibold text-gray-700 mb-3">Search Results:</h5>
              {searchResults.map((result) => (
                <div
                  key={result.domain}
                  className={`flex items-center justify-between p-4 rounded-xl border ${
                    result.available
                      ? 'bg-green-50 border-green-200'
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold text-slate-900">{result.domain}</span>
                      {result.available ? (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                          Available
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
                          Taken
                        </span>
                      )}
                    </div>
                    {result.available && result.price && (
                      <div className="mt-1 text-sm text-gray-600">
                        ${typeof result.price === 'string' ? result.price : result.price.toFixed(2)}/{result.currency || 'USD'} per year
                      </div>
                    )}
                  </div>
                  {result.available && (
                    <Button
                      onClick={() => handleAddToCart(result.domain)}
                      className="ml-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                    >
                      Add to Cart
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 🔁 Animations */}
      <style>{`
        @keyframes slide {
          from { background-position: 0 0; }
          to { background-position: 2000px 1000px; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
};

export default DomainSearch;
