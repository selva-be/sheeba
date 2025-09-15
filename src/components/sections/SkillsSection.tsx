import { useState } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Database, BarChart3, FileSpreadsheet, Calculator, Eye, Star, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [ref, inView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: false 
  });
  const controls = useAnimation();

  const skillsData = [
    {
      id: "python",
      name: "Python",
      icon: Code2,
      proficiency: 90,
      description: "Advanced data analysis with pandas, numpy, scikit-learn, matplotlib",
      color: "from-blue-500 to-purple-600",
      projects: 8
    },
    {
      id: "sql",
      name: "SQL", 
      icon: Database,
      proficiency: 85,
      description: "Complex queries, data manipulation, database optimization",
      color: "from-green-500 to-teal-600",
      projects: 12
    },
    {
      id: "powerbi",
      name: "Power BI",
      icon: BarChart3,
      proficiency: 88,
      description: "Interactive dashboards, DAX formulas, advanced analytics",
      color: "from-yellow-500 to-orange-600",
      projects: 6
    },
    {
      id: "excel",
      name: "Excel",
      icon: FileSpreadsheet,
      proficiency: 92,
      description: "Advanced formulas, pivot tables, VBA automation",
      color: "from-emerald-500 to-green-600",
      projects: 15
    },
    {
      id: "r",
      name: "R",
      icon: Calculator,
      proficiency: 75,
      description: "Statistical analysis, ggplot2, statistical modeling",
      color: "from-purple-500 to-pink-600",
      projects: 4
    },
    {
      id: "visualization",
      name: "Data Visualization",
      icon: Eye,
      proficiency: 89,
      description: "Tableau, advanced charting, storytelling with data",
      color: "from-cyan-500 to-blue-600",
      projects: 10
    }
  ];

  return (
    <section ref={ref} className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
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
            <span className="gradient-text">Technical Skills</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            A comprehensive toolkit for data analysis, visualization, and insights generation 
            built through hands-on experience and continuous learning.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillsData.map((skill, index) => {
            const Icon = skill.icon;
            const isHovered = hoveredSkill === skill.id;
            
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 50, rotateY: -30 }}
                animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0, y: 50, rotateY: -30 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.6 + index * 0.1, 
                  type: "spring", 
                  bounce: 0.3 
                }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 10,
                  rotateX: 5,
                  z: 50
                }}
                onHoverStart={() => setHoveredSkill(skill.id)}
                onHoverEnd={() => setHoveredSkill(null)}
                className="relative cursor-pointer"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card className="p-6 h-full glass border-white/20 hover-lift card-3d overflow-hidden">
                  {/* Background Gradient */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={isHovered ? { opacity: 0.1 } : { opacity: 0.05 }}
                    className={`absolute inset-0 bg-gradient-to-br ${skill.color} rounded-lg`} 
                  />
                  
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                          className={`p-3 rounded-xl bg-gradient-to-br ${skill.color} shadow-lg`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-bold">{skill.name}</h3>
                          <div className="flex items-center text-accent text-sm">
                            <Zap className="w-3 h-3 mr-1" />
                            <span>{skill.projects} projects</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center text-accent">
                        <Star className="w-4 h-4 mr-1 fill-current" />
                        <span className="text-sm font-semibold">{skill.proficiency}%</span>
                      </div>
                    </div>

                    {/* Animated Proficiency Bar */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Proficiency</span>
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={inView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ delay: 1 + index * 0.1 }}
                          className="text-sm text-accent font-bold"
                        >
                          {skill.proficiency}%
                        </motion.span>
                      </div>
                      
                      <div className="relative h-3 bg-muted/30 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0, opacity: 0 }}
                          animate={inView ? { 
                            width: `${skill.proficiency}%`, 
                            opacity: 1 
                          } : { 
                            width: 0, 
                            opacity: 0 
                          }}
                          transition={{ 
                            duration: 1.2, 
                            delay: 1.2 + index * 0.1,
                            type: "spring",
                            bounce: 0.3
                          }}
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                        >
                          <motion.div
                            animate={{ x: [0, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-white/20 rounded-full"
                          />
                        </motion.div>
                      </div>
                    </div>

                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: 1.4 + index * 0.1 }}
                      className="text-sm text-muted-foreground leading-relaxed mb-4"
                    >
                      {skill.description}
                    </motion.p>

                    {/* Hover Effect - Floating Icons */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          className="absolute inset-0 pointer-events-none"
                        >
                          {[...Array(6)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ 
                                x: "50%", 
                                y: "50%", 
                                opacity: 0 
                              }}
                              animate={{
                                x: `${Math.random() * 100}%`,
                                y: `${Math.random() * 100}%`,
                                opacity: [0, 0.6, 0],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                              className={`absolute w-2 h-2 rounded-full bg-gradient-to-br ${skill.color}`}
                            />
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h3 className="text-3xl font-bold mb-6 gradient-text">Continuous Learning Journey</h3>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            My skill set continues to evolve as I explore emerging technologies and take on new challenges 
            in the data science ecosystem. I believe in staying current with industry best practices 
            and cutting-edge tools.
          </p>
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {["Machine Learning", "Statistical Modeling", "Data Mining", "Business Intelligence"].map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 2 + index * 0.1, 
                  type: "spring", 
                  bounce: 0.4 
                }}
                whileHover={{ 
                  scale: 1.1, 
                  rotateY: 10,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                }}
                className="p-4 rounded-xl glass border border-white/20 hover-glow text-sm font-semibold cursor-pointer"
              >
                {area}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;