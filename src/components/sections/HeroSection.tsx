import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronDown, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-scroll";
import { useIsMobile } from "@/hooks/use-mobile";
import heroBackground from "@/assets/3d-hero-bg.jpg";
// import profilePhoto from "@/assets/profile-photo.jpg";
import { ParticleTextEffect } from "@/components/ui/particle-text-effect";

const HeroSection = () => {
  const [ref, inView] = useInView({ 
    threshold: 0.3, 
    triggerOnce: false 
  });
  const isMobile = useIsMobile();

  return (
    <section ref={ref} className="min-h-screen relative overflow-hidden pt-20">
      {/* Particle Text Effect Background */}
      <div className="absolute inset-0 z-10">
        <ParticleTextEffect 
          words={["SELVA SHEEBA", "DATA ANALYST", "PYTHON", "POWER BI", "SQL", "STORYTELLER"]}
          className="w-full h-full opacity-20"
        />
      </div>

      {/* Clean Professional Background */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
          src={heroBackground}
          alt="Professional Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85" />
      </div>

      {/* 3D Particles and Effects - Desktop/Tablet Only */}
      {!isMobile && (
        <>
          {/* Floating Particles */}
          <motion.div
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 left-10 w-4 h-4 bg-primary/30 rounded-full blur-sm"
          />
          <motion.div
            animate={{
              y: [20, -20, 20],
              x: [10, -10, 10],
              rotate: [360, 180, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute top-40 right-20 w-6 h-6 bg-accent/40 rounded-full blur-sm"
          />
          <motion.div
            animate={{
              y: [-15, 15, -15],
              x: [15, -15, 15],
              rotate: [0, 270, 360],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-40 left-20 w-3 h-3 bg-secondary/50 rounded-full blur-sm"
          />

          {/* Floating Geometric Shapes */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-32 right-32 w-16 h-16 border-2 border-primary/20 rotate-45"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1, 0.8, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-32 right-10 w-12 h-12 rounded-full border-2 border-accent/30"
          />

          {/* Glowing Orbs */}
          <motion.div
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/4 w-32 h-32 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-2xl"
          />
          <motion.div
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scale: [1.2, 0.8, 1.2],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-gradient-to-l from-secondary/10 to-primary/10 rounded-full blur-3xl"
          />

          {/* Animated Grid Overlay */}
          <motion.div
            animate={{ opacity: [0.05, 0.15, 0.05] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"
          />
        </>
      )}

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1 }}
        className="relative z-30 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 pt-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className={`grid ${isMobile ? 'grid-cols-1' : 'lg:grid-cols-2'} gap-12 items-center`}>
            {/* Mobile: Professional Profile Section */}
            {isMobile && (
              <motion.div
                initial={{ y: -30, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: -30, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="relative flex justify-center order-1 pt-8"
              >
                <div className="relative">
                  {/* Professional Profile Photo */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                    className="relative w-40 h-40 mx-auto"
                  >
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-primary/30 shadow-lg">
                      <img
                        src={"/image.jpg"}
                        alt="Selva Sheeba - Data Analyst"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Professional Skills Badges */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex justify-center gap-2 mt-4"
                  >
                    <span className="px-3 py-1 text-xs bg-primary/10 border border-primary/20 rounded-full font-medium">
                      Python
                    </span>
                    <span className="px-3 py-1 text-xs bg-accent/10 border border-accent/20 rounded-full font-medium">
                      Power BI
                    </span>
                    <span className="px-3 py-1 text-xs bg-secondary/10 border border-secondary/20 rounded-full font-medium">
                      SQL
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            )}
            
            {/* Professional Text Content */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className={`text-left ${isMobile ? 'order-2 mt-8 px-4' : ''}`}
            >
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-6"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                <span className="text-sm font-medium text-foreground">Available for opportunities</span>
              </motion.div>

              {/* Main Title */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mb-6"
              >
                <h1 className={`${isMobile ? 'text-4xl text-center' : 'text-6xl lg:text-7xl'} font-display font-bold leading-tight text-foreground`}>
                  Selva Sheeba
                </h1>
                
                <h2 className={`${isMobile ? 'text-xl text-center' : 'text-3xl lg:text-4xl'} font-heading font-medium text-muted-foreground mt-4`}>
                  Data Analyst & Storyteller
                </h2>
              </motion.div>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className={`flex items-center gap-2 mb-8 ${isMobile ? 'justify-center' : ''}`}
              >
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground font-medium">Based in India</span>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className={`${isMobile ? 'text-base text-center' : 'text-lg'} text-muted-foreground leading-relaxed mb-8 max-w-2xl`}
              >
                Transforming complex data into actionable insights and compelling stories. 
                Specialized in Python, Power BI, and SQL to drive data-driven decision making.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className={`flex gap-4 ${isMobile ? 'flex-col' : 'flex-row'}`}
              >
                <Link
                  to="projects"
                  smooth={true}
                  duration={500}
                  className="flex-1"
                >
                  <Button className={`${isMobile ? 'w-full' : ''} font-medium`}>
                    View My Work
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>

                <Link
                  to="contact"
                  smooth={true}
                  duration={500}
                  className="flex-1"
                >
                  <Button variant="outline" className={`${isMobile ? 'w-full' : ''} font-medium`}>
                    Get In Touch
                  </Button>
                </Link>

                {/* Resume Download Button */}
                <a
                  href="/resume.pdf"
                  download
                  className={`flex-1`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" className={`${isMobile ? 'w-full' : ''} font-medium`}>
                    Download Resume
                  </Button>
                </a>
              </motion.div>
            </motion.div>

            {/* Desktop: Professional Profile Section */}
            {!isMobile && (
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                className="relative flex justify-center"
              >
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                    className="relative w-80 h-80 mx-auto"
                  >
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                      <img
                        src={"/image.jpg"}
                        alt="Selva Sheeba - Data Analyst"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Desktop Skills */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="flex justify-center gap-3 mt-6"
                  >
                    <span className="px-4 py-2 text-sm bg-primary/10 border border-primary/20 rounded-full font-medium">
                      Python
                    </span>
                    <span className="px-4 py-2 text-sm bg-accent/10 border border-accent/20 rounded-full font-medium">
                      Power BI
                    </span>
                    <span className="px-4 py-2 text-sm bg-secondary/10 border border-secondary/20 rounded-full font-medium">
                      SQL
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-30"
      >
        <Link to="about" smooth={true} duration={500}>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center cursor-pointer group"
          >
            <span className="text-sm text-muted-foreground mb-2 group-hover:text-primary transition-colors">
              Scroll to explore
            </span>
            <ChevronDown className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
};

export default HeroSection;