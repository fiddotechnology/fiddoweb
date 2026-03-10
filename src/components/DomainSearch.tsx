import { useState, useEffect } from 'react';
import { Search, Loader2, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { whmcsService, WHMCSDomain } from '../services/whmcs';

const DomainSearch = () => {
  const [domain, setDomain] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<WHMCSDomain[]>([]);
  const [domainPricing, setDomainPricing] = useState<unknown>(null);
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
    } catch (error: unknown) {
      console.error('Domain search failed:', error);
      const err = error as { message?: string };
      if (err?.message === 'REDIRECT' || !err?.message) {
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
    { tld: '.com', price: '$15' },
    { tld: '.net', price: '$15' },
    { tld: '.org', price: '$15' },
    { tld: '.so', price: '$15' },
  ];

  const extractPrice = (value: unknown): string => {
    if (typeof value === 'string') return value;
    if (typeof value === 'number') return String(value);
    if (value && typeof value === 'object' && 'register' in value) {
      const reg = (value as { register?: Record<string, string> }).register;
      if (reg) {
        const firstKey = Object.keys(reg)[0];
        if (firstKey) return String(reg[firstKey]);
      }
    }
    return '15';
  };

  const popularTlds = domainPricing && typeof domainPricing === 'object'
    ? Object.entries(domainPricing)
        .slice(0, 4)
        .map(([tld, price]: [string, unknown]) => ({
          tld: `.${tld}`,
          price: extractPrice(price),
        }))
    : fallbackTlds;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-gray-700/50 bg-white dark:bg-gray-800/30 shadow-xl shadow-slate-200/40 dark:shadow-black/20">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 16h32M16 0v32' stroke='%230A4DA2' stroke-width='0.4' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: '32px 32px',
        }}
      />
      {/* Soft gradient overlays */}
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-[0.04]" style={{ background: 'radial-gradient(ellipse 70% 80% at 100% 20%, #0A4DA2, transparent 50%)' }} />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 pointer-events-none opacity-[0.03]" style={{ background: 'radial-gradient(ellipse 100% 100% at 0% 100%, rgba(6, 182, 212, 0.08), transparent 60%)' }} />
      <div className="absolute inset-0 overlay-noise rounded-2xl opacity-30 pointer-events-none" />

      <div className="relative flex flex-col lg:flex-row min-h-0">
        {/* Left column: intro */}
        <div className="lg:w-[45%] xl:w-[42%] flex flex-col justify-center p-6 sm:p-8 lg:py-8 lg:pl-8 lg:pr-6 xl:pl-10 xl:pr-8 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-gray-700/50">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
            Looking for a{' '}
            <span className="text-fiddo-blue dark:text-fiddo-cyan">Premium Domain Name?</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed max-w-sm">
            Get instant recommendations and secure your domain with FIDDO Technology's reliable infrastructure.
          </p>
        </div>

        {/* Right column: search form */}
        <div className="flex-1 p-6 sm:p-8 lg:py-8 lg:pr-8 xl:pr-10">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Choose Your Domain Today!
          </h3>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-gray-500 pointer-events-none" />
              <Input
                type="text"
                placeholder="yourbrand.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 h-12 rounded-xl border-slate-200 dark:border-gray-600 bg-slate-50/80 dark:bg-gray-800/50 text-base placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-fiddo-blue/20 focus-visible:border-fiddo-blue"
              />
            </div>
            <Button
              type="submit"
              disabled={isSearching}
              className="h-12 px-6 rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold shrink-0 shadow-md"
            >
              {isSearching ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2 text-white" />
                  Search
                </>
              )}
            </Button>
          </form>

          {/* TLD chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {popularTlds.map((item) => (
              <button
                key={item.tld}
                type="button"
                onClick={() => setDomain(domain ? domain.replace(/\.[a-z]+$/i, '') + item.tld : `yourbrand${item.tld}`)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-gray-600 bg-slate-50 dark:bg-gray-800/80 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-gray-300 hover:border-fiddo-blue/40 hover:bg-fiddo-blue/5 dark:hover:bg-fiddo-cyan/5 transition-colors"
              >
                <span>{item.tld}</span>
                <span className="text-slate-500 dark:text-gray-400">{item.price}/yr</span>
              </button>
            ))}
          </div>

          {/* Error */}
          {searchError && (
            <div className="mt-5 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200/80 dark:border-red-800/50">
              <p className="text-sm text-red-700 dark:text-red-300">{searchError}</p>
              <a
                href={`https://fiddotechnology.com/billing/domainchecker.php?domain=${encodeURIComponent(domain)}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
              >
                Open domain checker
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Results */}
          {searchResults.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 mb-3">
                Availability results
              </p>
              <ul className="space-y-3">
              {searchResults.map((result) => (
                  <li
                  key={result.domain}
                    className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl border ${
                      result.available
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-800/50'
                        : 'bg-slate-50/80 dark:bg-gray-800/50 border-slate-200/80 dark:border-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-semibold text-slate-900 dark:text-white break-all">{result.domain}</span>
                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    result.available
                            ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-200 dark:bg-gray-600 text-slate-600 dark:text-gray-400'
                        }`}
                      >
                        {result.available ? 'Available' : 'Taken'}
                        </span>
                    </div>
                    {result.available && (
                      <div className="flex items-center gap-4 shrink-0">
                        {result.price != null && (
                          <span className="text-sm font-semibold text-slate-700 dark:text-gray-300">
                            ${typeof result.price === 'string' ? result.price : result.price.toFixed(2)}/{result.currency || 'yr'}
                          </span>
                        )}
                        <Button
                          onClick={() => handleAddToCart(result.domain)}
                          size="sm"
                          className="rounded-xl bg-gradient-to-r from-fiddo-blue to-fiddo-cyan hover:opacity-95 text-white font-semibold px-4 py-2 h-auto text-sm shadow-md"
                        >
                          Add to cart
                        </Button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Browse link */}
          <div className="mt-5">
            <a
              href="https://fiddotechnology.com/billing/cart.php?a=add&domain=register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-fiddo-blue dark:text-fiddo-cyan hover:underline"
            >
              Browse all domain extensions
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DomainSearch;
