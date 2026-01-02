// WHMCS Integration Service
// Use production WHMCS billing URL
const WHMCS_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:8080'
  : 'https://fiddotechnology.com/billing';

// Use real WHMCS API in production, mock data for offline development
const USE_MOCK_DATA = false;

export interface WHMCSProduct {
  id: number;
  name: string;
  description: string;
  pricing: {
    monthly: number;
    quarterly: number;
    semiannually: number;
    annually: number;
    biennially: number;
    triennially: number;
  };
  features: string[];
  category: string;
}

export interface WHMCSDomain {
  domain: string;
  available: boolean;
  price: number | string;
  currency: string;
  tld: string;
  status?: string; // WHMCS may use 'status' instead of 'available'
}

export interface WHMCSClient {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  companyname: string;
  status: string;
}

class WHMCSService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = WHMCS_BASE_URL;
  }

  // Domain Checker API
  async checkDomainAvailability(domain: string): Promise<WHMCSDomain[]> {
    // Use mock data for development since ionCube Loader is not available
    if (USE_MOCK_DATA) {
      return [
        {
          domain: `${domain}.com`,
          available: true,
          price: 12.99,
          currency: 'USD',
          tld: 'com'
        },
        {
          domain: `${domain}.net`,
          available: true,
          price: 14.99,
          currency: 'USD',
          tld: 'net'
        },
        {
          domain: `${domain}.org`,
          available: false,
          price: 13.99,
          currency: 'USD',
          tld: 'org'
        }
      ];
    }

    try {
      // Extract base domain name (remove TLD if present)
      const baseDomain = domain.replace(/\.(com|net|org|so|info|biz|co|io|dev)$/i, '').trim();
      
      if (!baseDomain) {
        throw new Error('Invalid domain name');
      }

      // Common TLDs to check
      const commonTlds = ['com', 'net', 'org', 'so', 'info'];
      const tldList = commonTlds.join(',');
      
      // Try direct WHMCS feed first, then proxy as fallback
      let response: Response | null = null;
      let useProxy = false;
      
      try {
        response = await fetch(`${this.baseUrl}/feeds/domainchecker.php`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
          },
          body: `domain=${encodeURIComponent(baseDomain)}&tlds=${tldList}`,
        });
      } catch (directError) {
        // If direct fetch fails (CORS), try proxy
        useProxy = true;
        const formData = new URLSearchParams();
        formData.append('domain', baseDomain);
        formData.append('tlds', tldList);
        
        response = await fetch('/whmcs-proxy.php?action=domaincheck', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
          },
          body: formData.toString(),
        });
      }

      if (!response || !response.ok) {
        // If proxy also failed, try alternative format without tlds parameter
        if (!useProxy) {
          try {
            const altResponse = await fetch(`${this.baseUrl}/feeds/domainchecker.php`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json',
              },
              body: `domain=${encodeURIComponent(baseDomain)}`,
            });

            if (altResponse.ok) {
              response = altResponse;
            } else {
              throw new Error('Domain check failed');
            }
          } catch {
            throw new Error('Domain check failed');
          }
        } else {
          throw new Error('Domain check failed');
        }
      }

      const responseText = await response.text();
      let data;
      
      try {
        data = JSON.parse(responseText);
      } catch {
        // If not JSON, try to parse as text/html or other formats
        const parsed = this.parseDomainResponse(responseText, baseDomain);
        if (parsed.length > 0) return parsed;
        throw new Error('Invalid response format');
      }
      
      // Handle different response formats from WHMCS
      let domains: any[] = [];
      
      if (Array.isArray(data)) {
        domains = data;
      } else if (data.domains && Array.isArray(data.domains)) {
        domains = data.domains;
      } else if (data.results && Array.isArray(data.results)) {
        domains = data.results;
      } else if (typeof data === 'object') {
        // WHMCS may return object with TLD keys
        domains = Object.entries(data).map(([tld, info]: [string, any]) => ({
          domain: `${baseDomain}.${tld}`,
          tld: tld,
          available: info.status === 'available' || info.available === true,
          price: info.price || info.register || 0,
          currency: info.currency || 'USD',
          status: info.status
        }));
      }
      
      // Normalize the response format
      return domains.map((item: any) => ({
        domain: item.domain || `${baseDomain}.${item.tld || item.extension || 'com'}`,
        tld: item.tld || item.extension || item.domain?.split('.').pop() || 'com',
        available: item.available !== undefined 
          ? item.available 
          : (item.status === 'available' || item.status === 'availableforregistration'),
        price: typeof item.price === 'string' ? parseFloat(item.price) : (item.price || 0),
        currency: item.currency || item.currencyCode || 'USD',
        status: item.status
      }));
    } catch (error: any) {
      console.error('Domain check error:', error);
      // If API fails, redirect to WHMCS domain checker page
      throw new Error('REDIRECT');
    }
  }

  // Helper method to parse various WHMCS response formats
  private parseDomainResponse(responseText: string, baseDomain: string): WHMCSDomain[] {
    // Try to extract domain info from various formats
    const results: WHMCSDomain[] = [];
    
    // If response contains HTML or plain text, try common TLDs as fallback
    if (responseText.includes('<') || !responseText.trim().startsWith('{') && !responseText.trim().startsWith('[')) {
      // Return empty array, let it fall through to redirect
      return [];
    }
    
    return results;
  }

  // Get Domain Pricing
  async getDomainPricing(): Promise<any> {
    // Use mock data for development since ionCube Loader is not available
    if (USE_MOCK_DATA) {
      return {
        com: '12.99',
        net: '14.99',
        org: '13.99',
        so: '24.99'
      };
    }

    try {
      // Try direct WHMCS feed first, then proxy as fallback
      let response: Response | null = null;
      
      try {
        response = await fetch(`${this.baseUrl}/feeds/domainpricing.php`, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
          mode: 'cors',
          credentials: 'omit',
        });
      } catch (directError) {
        // If direct fetch fails (CORS), try proxy
        response = await fetch('/whmcs-proxy.php?action=domainpricing', {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        });
      }
      
      if (!response || !response.ok) {
        throw new Error('Failed to fetch domain pricing');
      }

      const responseText = await response.text();
      let data;
      
      try {
        data = JSON.parse(responseText);
      } catch {
        // If response is not JSON, return fallback
        console.warn('Domain pricing response is not JSON');
        throw new Error('Invalid response format');
      }
      
      // WHMCS may return pricing in different formats
      // Normalize to object with TLD keys
      if (Array.isArray(data)) {
        // Convert array to object
        const pricingObj: any = {};
        data.forEach((item: any) => {
          const tld = item.tld || item.extension || item.domain?.split('.').pop();
          if (tld) {
            pricingObj[tld] = item.register || item.price || item.annually || item.yearly;
          }
        });
        return pricingObj;
      }
      
      return data;
    } catch (error) {
      console.error('Domain pricing error:', error);
      // Return fallback pricing
      return {
        com: '12.99',
        net: '14.99',
        org: '13.99',
        so: '24.99',
        info: '14.99',
        biz: '15.99'
      };
    }
  }

  // Get Product Pricing
  async getProductPricing(productId?: number): Promise<any> {
    try {
      const url = productId 
        ? `${this.baseUrl}/feeds/productpricing.php?pid=${productId}`
        : `${this.baseUrl}/feeds/productpricing.php`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch product pricing');
      }

      return await response.json();
    } catch (error) {
      console.error('Product pricing error:', error);
      return null;
    }
  }

  // Get Products Info
  async getProductsInfo(): Promise<WHMCSProduct[]> {
    // Try to fetch real data from WHMCS
    if (USE_MOCK_DATA) {
      return [
        {
          id: 1,
          name: 'Basic Hosting',
          description: 'Perfect for personal websites',
          pricing: {
            monthly: 2.99,
            quarterly: 8.97,
            semiannually: 17.94,
            annually: 35.88,
            biennially: 71.76,
            triennially: 107.64
          },
          features: [
            '10GB SSD Storage',
            'Free SSL Certificate',
            'Unlimited Bandwidth',
            '1 Website',
            'Email Accounts',
            '24/7 Support'
          ],
          category: 'hosting'
        },
        {
          id: 2,
          name: 'Pro Hosting',
          description: 'Best for growing businesses',
          pricing: {
            monthly: 5.99,
            quarterly: 17.97,
            semiannually: 35.94,
            annually: 71.88,
            biennially: 143.76,
            triennially: 215.64
          },
          features: [
            '50GB SSD Storage',
            'Free SSL Certificate',
            'Unlimited Bandwidth',
            '5 Websites',
            'Daily Backups',
            'Priority Support'
          ],
          category: 'hosting'
        },
        {
          id: 3,
          name: 'Business Hosting',
          description: 'For high-traffic websites',
          pricing: {
            monthly: 9.99,
            quarterly: 29.97,
            semiannually: 59.94,
            annually: 119.88,
            biennially: 239.76,
            triennially: 359.64
          },
          features: [
            'Unlimited SSD Storage',
            'Free SSL Certificate',
            'Unlimited Bandwidth',
            'Unlimited Websites',
            'Free Domain',
            'Dedicated Support'
          ],
          category: 'hosting'
        }
      ];
    }

    try {
      const response = await fetch(`${this.baseUrl}/feeds/productsinfo.php`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch products info');
      }

      const data = await response.json();
      return data.products || [];
    } catch (error) {
      console.error('Products info error:', error);
      // Return mock products for development
      return [
        {
          id: 1,
          name: 'Basic Hosting',
          description: 'Perfect for personal websites',
          pricing: {
            monthly: 2.99,
            quarterly: 8.97,
            semiannually: 17.94,
            annually: 35.88,
            biennially: 71.76,
            triennially: 107.64
          },
          features: [
            '10GB SSD Storage',
            'Free SSL Certificate',
            'Unlimited Bandwidth',
            '1 Website',
            'Email Accounts',
            '24/7 Support'
          ],
          category: 'hosting'
        },
        {
          id: 2,
          name: 'Pro Hosting',
          description: 'Best for growing businesses',
          pricing: {
            monthly: 5.99,
            quarterly: 17.97,
            semiannually: 35.94,
            annually: 71.88,
            biennially: 143.76,
            triennially: 215.64
          },
          features: [
            '50GB SSD Storage',
            'Free SSL Certificate',
            'Unlimited Bandwidth',
            '5 Websites',
            'Daily Backups',
            'Priority Support'
          ],
          category: 'hosting'
        },
        {
          id: 3,
          name: 'Business Hosting',
          description: 'For high-traffic websites',
          pricing: {
            monthly: 9.99,
            quarterly: 29.97,
            semiannually: 59.94,
            annually: 119.88,
            biennially: 239.76,
            triennially: 359.64
          },
          features: [
            'Unlimited SSD Storage',
            'Free SSL Certificate',
            'Unlimited Bandwidth',
            'Unlimited Websites',
            'Free Domain',
            'Dedicated Support'
          ],
          category: 'hosting'
        }
      ];
    }
  }

  // Get Cart Total
  async getCartTotal(): Promise<number> {
    try {
      const response = await fetch(`${this.baseUrl}/feeds/carttotal.php`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch cart total');
      }

      const data = await response.json();
      return data.total || 0;
    } catch (error) {
      console.error('Cart total error:', error);
      return 0;
    }
  }

  // Get Cart Items Count
  async getCartItemsCount(): Promise<number> {
    try {
      const response = await fetch(`${this.baseUrl}/feeds/cartnumitems.php`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch cart items count');
      }

      const data = await response.json();
      return data.count || 0;
    } catch (error) {
      console.error('Cart items count error:', error);
      return 0;
    }
  }

  // Redirect to WHMCS pages
  redirectToClientArea() {
    window.location.href = `https://fiddotechnology.com/billing/clientarea.php`;
  }

  redirectToCart() {
    window.location.href = `https://fiddotechnology.com/billing`;
  }

  redirectToLogin() {
    window.location.href = `https://fiddotechnology.com/billing/login.php`;
  }

  redirectToRegister() {
    window.location.href = `https://fiddotechnology.com/billing/register.php`;
  }

  redirectToDomainRegister(domain?: string) {
    const url = domain 
      ? `https://fiddotechnology.com/billing/cart.php?a=add&domain=register&query=${encodeURIComponent(domain)}`
      : `https://fiddotechnology.com/billing/cart.php?a=add&domain=register`;
    window.location.href = url;
  }

  redirectToDomainTransfer(domain?: string) {
    const url = domain 
      ? `https://fiddotechnology.com/billing/cart.php?a=add&domain=transfer&query=${encodeURIComponent(domain)}`
      : `https://fiddotechnology.com/billing/cart.php?a=add&domain=transfer`;
    window.location.href = url;
  }

  redirectToHostingOrder(productId?: number) {
    const url = productId 
      ? `${this.baseUrl}/cart.php?a=add&pid=${productId}`
      : `${this.baseUrl}/cart.php`;
    window.location.href = url;
  }
}

export const whmcsService = new WHMCSService();
export default whmcsService;
