import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Database, BarChart3, FileSpreadsheet, Calculator, Eye, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  const skillsData = [
    {
      id: "python",
      name: "Python",
      icon: Code2,
      proficiency: 90,
      description: "Advanced data analysis, pandas, numpy, scikit-learn, matplotlib, seaborn",
      projects: ["Global Layoff Analysis", "Chronic Kidney Disease Analysis"],
      color: "from-blue-500 to-purple-600"
    },
    {
      id: "sql",
      name: "SQL", 
      icon: Database,
      proficiency: 85,
      description: "Complex queries, data manipulation, database design, MySQL, PostgreSQL",
      projects: ["E-Commerce Sales Insights", "Data Pipeline Development"],
      color: "from-green-500 to-teal-600"
    },
    {
      id: "powerbi",
      name: "Power BI",
      icon: BarChart3,
      proficiency: 88,
      description: "Interactive dashboards, DAX formulas, data modeling, report automation",
      projects: ["Sales Performance Dashboard", "KPI Tracking System"],
      color: "from-yellow-500 to-orange-600"
    },
    {
      id: "excel",
      name: "Excel",
      icon: FileSpreadsheet,
      proficiency: 92,
      description: "Advanced formulas, pivot tables, VBA, statistical analysis, data cleaning",
      projects: ["Financial Analysis Models", "Automated Reporting Systems"],
      color: "from-emerald-500 to-green-600"
    },
    {
      id: "r",
      name: "R",
      icon: Calculator,
      proficiency: 75,
      description: "Statistical analysis, ggplot2, dplyr, statistical modeling, hypothesis testing",
      projects: ["Statistical Research", "Predictive Modeling"],
      color: "from-purple-500 to-pink-600"
    },
    {
      id: "visualization",
      name: "Data Visualization",
      icon: Eye,
      proficiency: 89,
      description: "Tableau, matplotlib, seaborn, plotly, storytelling with data",
      projects: ["Interactive Dashboards", "Business Intelligence Reports"],
      color: "from-cyan-500 to-blue-600"
    }
  ];

  const categories = [
    {
      title: "Programming & Analysis",
      skills: ["python", "sql", "r"]
    },
    {
      title: "Visualization & BI",
      skills: ["powerbi", "excel", "visualization"]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="gradient-text">Technical Skills</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for data analysis, visualization, and insights generation
            built through hands-on experience and continuous learning.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-16"
        >
          {categories.map((category, categoryIndex) => (
            <motion.div key={categoryIndex} variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-8 text-center gradient-text">
                {category.title}
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skillId) => {
                  const skill = skillsData.find(s => s.id === skillId)!;
                  const Icon = skill.icon;
                  const isHovered = hoveredSkill === skill.id;
                  
                  return (
                    <motion.div
                      key={skill.id}
                      variants={itemVariants}
                      whileHover={{ 
                        scale: 1.05,
                        rotateY: 5,
                        rotateX: 5,
                      }}
                      onHoverStart={() => setHoveredSkill(skill.id)}
                      onHoverEnd={() => setHoveredSkill(null)}
                      className="relative"
                    >
                      <Card className="p-6 h-full glass border-white/20 hover-lift card-3d overflow-hidden">
                        {/* Background Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-5`} />
                        
                        <div className="relative z-10">
                          {/* Header */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className={`p-3 rounded-lg bg-gradient-to-br ${skill.color} shadow-lg`}>
                                <Icon className="w-6 h-6 text-white" />
                              </div>
                              <h3 className="text-xl font-bold">{skill.name}</h3>
                            </div>
                            <div className="flex items-center text-accent">
                              <Star className="w-4 h-4 mr-1" />
                              <span className="text-sm font-semibold">{skill.proficiency}%</span>
                            </div>
                          </div>

                          {/* Proficiency Bar */}
                          <div className="mb-4">
                            <Progress 
                              value={isHovered ? skill.proficiency : 0} 
                              className="h-2 bg-muted/30"
                            />
                          </div>

                          {/* Description */}
                          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                            {skill.description}
                          </p>

                          {/* Projects */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-accent">Related Projects:</h4>
                            <div className="flex flex-wrap gap-1">
                              {skill.projects.map((project, index) => (
                                <span 
                                  key={index}
                                  className="text-xs px-2 py-1 rounded-md bg-white/10 text-foreground/80 border border-white/20"
                                >
                                  {project}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Hover Effect */}
                        <motion.div
                          initial={false}
                          animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                          className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-5 rounded-lg`}
                        />
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Summary */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20 text-center"
        >
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 gradient-text">Continuous Learning</h2>
            <p className="text-lg text-muted-foreground mb-8">
              I believe in staying current with the latest tools and techniques in data analysis. 
              My skill set continues to evolve as I take on new challenges and explore emerging 
              technologies in the data science ecosystem.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["Machine Learning", "Statistical Modeling", "Data Mining", "Business Intelligence"].map((area, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-4 rounded-lg glass border border-white/20 hover-glow"
                >
                  <div className="font-semibold text-sm">{area}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;