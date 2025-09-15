import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import { 
  Home, 
  User, 
  Code, 
  FolderOpen, 
  Mail, 
  Menu, 
  X,
  ChevronUp
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ScrollNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills", icon: Code },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id);
      const scrollPosition = window.scrollY + 100;

      setShowScrollTop(window.scrollY > 500);

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Main Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-shrink-0"
            >
              <Link
                to="home"
                smooth={true}
                duration={800}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">S</span>
                </div>
                <span className="gradient-text font-bold text-xl">Selva Sheeba</span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden md:block"
            >
              <div className="flex items-center space-x-1">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.1 * index + 0.4 }}
                    >
                      <Link
                        to={item.id}
                        smooth={true}
                        duration={800}
                        offset={-80}
                        className={`
                          relative px-3 py-2 rounded-lg text-sm font-medium cursor-pointer
                          flex items-center space-x-2 transition-all duration-300
                          ${isActive 
                            ? "text-primary-foreground" 
                            : "text-muted-foreground hover:text-foreground"
                          }
                        `}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeSection"
                            className="absolute inset-0 bg-primary rounded-lg shadow-glow"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        <div className="relative z-10 flex items-center space-x-2">
                          <Icon size={16} />
                          <span>{item.label}</span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:hidden"
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground hover:bg-white/10"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-16 right-0 z-30 w-64 h-[calc(100vh-4rem)] glass border-l border-white/10 md:hidden"
          >
            <div className="p-4 space-y-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1, type: "spring", damping: 15 }}
                  >
                    <Link
                      to={item.id}
                      smooth={true}
                      duration={800}
                      offset={-80}
                      onClick={() => setIsOpen(false)}
                      className={`
                        flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium
                        cursor-pointer transition-all duration-300
                        ${isActive 
                          ? "bg-primary text-primary-foreground shadow-glow" 
                          : "text-muted-foreground hover:text-foreground hover:bg-white/10"
                        }
                      `}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", damping: 15 }}
            className="fixed bottom-8 right-8 z-30"
          >
            <Button
              size="icon"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow hover-lift rounded-full"
            >
              <ChevronUp size={20} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Dots Indicator */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-30 hidden lg:flex flex-col space-y-4">
        {navItems.map((item) => (
          <Link
            key={item.id}
            to={item.id}
            smooth={true}
            duration={800}
            offset={-80}
            className="cursor-pointer group"
          >
            <div className="relative">
              <div className={`
                w-3 h-3 rounded-full border-2 transition-all duration-300
                ${activeSection === item.id 
                  ? "bg-primary border-primary shadow-glow" 
                  : "border-muted-foreground hover:border-primary"
                }
              `} />
              <div className="absolute right-6 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="px-2 py-1 text-xs bg-card border border-border rounded whitespace-nowrap">
                  {item.label}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default ScrollNavigation;