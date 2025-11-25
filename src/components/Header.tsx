import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import TopBanner from '@/components/TopBanner';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AppointmentDialog from '@/components/AppointmentDialog';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
    
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/30 backdrop-blur-xl shadow-lg ring-1 ring-white/20 rounded-b-2xl pb-2'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-1">
          {/* <AnimatePresence initial={false}>
            {!isScrolled && <TopBanner />}
          </AnimatePresence> */}

          <div>
            <div className="flex items-center justify-between pt-4">
              {/* Logo */}
              <motion.a
                href="#home"
                onClick={(e) => handleSmoothScroll(e, '#home')}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center"
              >
                <img
                  src="/logo-depotax (2).png"
                  alt="DepoTax Logo"
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </motion.a>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`font-body font-medium transition-colors hover:text-primary cursor-pointer ${
                      isScrolled ? 'text-foreground' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <AppointmentDialog>
                    <Button size="lg" className="font-semibold shadow-elegant">
                      Book Appointment
                    </Button>
                  </AppointmentDialog>
                </motion.div>
              </nav>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className={isScrolled ? 'text-foreground' : 'text-white'} size={24} />
                ) : (
                  <Menu className={isScrolled ? 'text-foreground' : 'text-white'} size={24} />
                )}
              </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.nav
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden mt-4 flex flex-col gap-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-border/50"
                >
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleSmoothScroll(e, item.href)}
                      className="font-body font-medium text-foreground hover:text-primary transition-colors py-2 cursor-pointer"
                    >
                      {item.label}
                    </a>
                  ))}
                  <AppointmentDialog>
                    <Button size="lg" className="font-semibold w-full">
                      Book Appointment
                    </Button>
                  </AppointmentDialog>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
