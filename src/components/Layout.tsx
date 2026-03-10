import { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTE_PATHS, CONTACT_INFO } from '@/lib/index';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        const height = headerRef.current.offsetHeight;
        setHeaderHeight(height);
        document.documentElement.style.setProperty('--header-height', `${height}px`);
      }
    };

    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    if (headerRef.current) {
      resizeObserver.observe(headerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { to: ROUTE_PATHS.HOME, label: 'Home' },
    { to: ROUTE_PATHS.FAQ, label: 'FAQ' },
    { to: ROUTE_PATHS.FORECLOSURE_RESOURCES, label: 'Foreclosure Resources' },
    { to: ROUTE_PATHS.REVIEWS, label: 'Reviews' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm'
            : 'bg-background'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <NavLink
              to={ROUTE_PATHS.HOME}
              className="flex flex-col transition-opacity hover:opacity-80"
            >
              <span className="text-xl font-bold text-primary">
                {CONTACT_INFO.COMPANY_NAME}
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                {CONTACT_INFO.TAGLINE}
              </span>
            </NavLink>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-primary ${
                      isActive ? 'text-primary' : 'text-foreground'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${CONTACT_INFO.PHONE}`}
                className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                {CONTACT_INFO.PHONE_DISPLAY}
              </a>
              <Button asChild size="sm">
                <a href={`tel:${CONTACT_INFO.PHONE}`}>Get Free Consultation</a>
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium py-2 transition-colors hover:text-primary ${
                      isActive ? 'text-primary' : 'text-foreground'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4 border-t border-border flex flex-col gap-3">
                <a
                  href={`tel:${CONTACT_INFO.PHONE}`}
                  className="flex items-center gap-2 text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                >
                  <Phone className="w-5 h-5" />
                  {CONTACT_INFO.PHONE_DISPLAY}
                </a>
                <Button asChild className="w-full">
                  <a href={`tel:${CONTACT_INFO.PHONE}`}>Get Free Consultation</a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main style={{ paddingTop: `${headerHeight}px` }} className="flex-1">
        {children}
      </main>

      <footer className="bg-muted/30 border-t border-border mt-24">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">
                {CONTACT_INFO.COMPANY_NAME}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {CONTACT_INFO.TAGLINE}
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${CONTACT_INFO.PHONE}`}
                  className="text-sm hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  {CONTACT_INFO.PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.EMAIL}`}
                  className="text-sm hover:text-primary transition-colors"
                >
                  {CONTACT_INFO.EMAIL}
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <div className="flex flex-col gap-2">
                <a
                  href="tel:1-877-601-4673"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Colorado Foreclosure Hotline: 1.877.601.HOPE (4673)
                </a>
                <a
                  href={CONTACT_INFO.EXTERNAL_LINKS.DEBT_HELP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Debt Help Resources
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground text-center md:text-left">
                © 2026 {CONTACT_INFO.COMPANY_NAME}. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground text-center md:text-right">
                Educational resources provided for informational purposes only.
                Consult with a HUD-approved counselor for personalized advice.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
