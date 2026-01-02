import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Immediately scroll to top when route changes
    if (typeof window !== 'undefined') {
      // Use requestAnimationFrame to ensure DOM is ready
      requestAnimationFrame(() => {
        try {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        } catch {
          window.scrollTo(0, 0);
          if (document?.documentElement) document.documentElement.scrollTop = 0;
          if (document?.body) document.body.scrollTop = 0;
        }
      });
      
      // Also try after a tiny delay as backup
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        if (document?.documentElement) document.documentElement.scrollTop = 0;
        if (document?.body) document.body.scrollTop = 0;
      }, 0);
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;