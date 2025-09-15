import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, BookOpen, Award, TrendingUp, Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

const AboutSection = () => {
  const [ref, inView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: false 
  });

  const timelineData = [
    {
      year: "2024",
      title: "Data Analyst Intern",
      organization: "TechnoHacks EduTech",
      location: "Remote",
      description: "Developing advanced analytics solutions and visualization dashboards",
      icon: TrendingUp,
      type: "experience",
      color: "from-blue-500 to-purple-600"
    },
    {
      year: "2022-2024",
      title: "Mathematics Teacher",
      organization: "Educational Institutions",
      location: "Nagercoil, Tamil Nadu",
      description: "Teaching advanced mathematics with data-driven methodologies",
      icon: BookOpen,
      type: "experience", 
      color: "from-green-500 to-teal-600"
    },
    {
      year: "2021",
      title: "Master of Science in Mathematics",
      organization: "University",
      location: "Tamil Nadu",
      description: "Specialized in statistical analysis and mathematical modeling",
      icon: GraduationCap,
      type: "education",
      color: "from-purple-500 to-pink-600"
    },
    {
      year: "2019",
      title: "Bachelor of Science in Mathematics",
      organization: "University",
      location: "Tamil Nadu", 
      description: "Strong foundation in mathematical principles and analytical thinking",
      icon: Award,
      type: "education",
      color: "from-orange-500 to-red-600"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-10 w-64 h-64 rounded-full bg-gradient-primary blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-gradient-accent blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="text-center mb-20"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.4 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="gradient-text">About Me</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            A dedicated data analyst with a passion for transforming complex datasets 
            into actionable insights and a strong educational foundation in mathematics.
          </motion.p>
        </motion.div>

        {/* Bio Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-center">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, delay: 0.6, type: "spring", bounce: 0.3 }}
          >
            <h3 className="text-3xl font-bold mb-6 gradient-text">My Journey</h3>
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                With a Master's degree in Mathematics and hands-on experience as both an educator 
                and data analyst, I bring a unique perspective that combines theoretical knowledge 
                with practical application.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                My background in mathematics education has honed my ability to break down complex 
                problems and communicate insights clearly to diverse audiences.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                I specialize in statistical analysis, data visualization, and machine learning, 
                helping organizations make data-driven decisions that drive growth and innovation.
              </motion.p>
            </div>
          </motion.div>

          {/* Animated Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 1, delay: 0.8, type: "spring", bounce: 0.3 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: "3+", label: "Years Experience", icon: TrendingUp },
              { number: "15+", label: "Projects Completed", icon: Award },
              { number: "5+", label: "Technologies", icon: BookOpen },
              { number: "100%", label: "Client Satisfaction", icon: GraduationCap }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1, type: "spring", bounce: 0.5 }}
                  whileHover={{ scale: 1.05, rotateY: 10 }}
                  className="text-center p-6 glass border border-white/20 rounded-2xl hover-lift card-3d"
                >
                  <Icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 + index * 0.1 }}
                    className="text-3xl font-bold gradient-text mb-2"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center mb-12 gradient-text">
            Education & Experience Timeline
          </h3>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line - Desktop */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-primary rounded-full opacity-30 hidden md:block" />
            {/* Timeline Line - Mobile */}
            <div className="absolute left-8 top-0 h-full w-1 bg-gradient-primary rounded-full opacity-30 md:hidden" />
            
            <div className="space-y-8 md:space-y-16">
              {timelineData.map((item, index) => {
                const Icon = item.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -100 : 100 }}
                    transition={{ duration: 0.8, delay: 1.6 + index * 0.2, type: "spring", bounce: 0.3 }}
                    className={`flex items-center ${isEven ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
                  >
                    {/* Mobile Layout */}
                    <div className="md:hidden w-full pl-20">
                      <Card className="p-4 glass border-white/20 hover-lift card-3d overflow-hidden">
                        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-5`} />
                        <div className="relative z-10">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color} shadow-lg`}>
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-xs text-accent font-semibold">{item.year}</span>
                          </div>
                          <h4 className="text-base font-bold mb-2">{item.title}</h4>
                          <p className="text-primary font-medium mb-1 text-sm">{item.organization}</p>
                          <div className="flex items-center text-xs text-muted-foreground mb-2">
                            <MapPin className="w-3 h-3 mr-1" />
                            {item.location}
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                        </div>
                      </Card>
                    </div>

                    {/* Desktop Layout */}
                    <div className={`hidden md:block w-1/2 ${isEven ? "pr-8 text-right" : "pl-8 text-left"}`}>
                      <Card className={`p-6 glass border-white/20 hover-lift card-3d overflow-hidden ${
                        isEven ? "ml-auto" : "mr-auto"
                      } max-w-sm`}>
                        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-5`} />
                        <div className="relative z-10">
                          <div className="flex items-center space-x-3 mb-4">
                            <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color} shadow-lg`}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-sm text-accent font-semibold">{item.year}</span>
                          </div>
                          <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                          <p className="text-primary font-medium mb-1">{item.organization}</p>
                          <div className="flex items-center text-xs text-muted-foreground mb-3">
                            <MapPin className="w-3 h-3 mr-1" />
                            {item.location}
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </Card>
                    </div>
                    
                    {/* Timeline Node */}
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="relative flex items-center justify-center z-10 md:block hidden"
                    >
                      <div className="w-6 h-6 bg-primary rounded-full border-4 border-background shadow-glow" />
                    </motion.div>

                    {/* Mobile Timeline Node */}
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="absolute left-6 flex items-center justify-center z-10 md:hidden"
                    >
                      <div className="w-4 h-4 bg-primary rounded-full border-2 border-background shadow-lg" />
                    </motion.div>
                    
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Skills Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold mb-8 gradient-text">Core Competencies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {["Statistical Analysis", "Data Visualization", "Machine Learning", "Problem Solving"].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.6, delay: 2.2 + index * 0.1, type: "spring", bounce: 0.4 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-4 rounded-xl glass border border-white/20 hover-glow text-sm font-semibold"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;