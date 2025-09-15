import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  ExternalLink, 
  Github, 
  BarChart3, 
  Heart, 
  ShoppingCart, 
  X,
  Calendar,
  Users,
  TrendingUp,
  Database,
  Eye,
  Zap,
  Award
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [ref, inView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: false 
  });

  const projects = [
    {
      id: 1,
      title: "Global Layoff Analysis",
      subtitle: "Comprehensive Data Analysis",
      description: "Deep dive into global employment trends revealing critical workforce patterns across industries and regions.",
      longDescription: "This comprehensive project analyzes global layoff data from 2020-2024, examining trends across different industries, company sizes, and geographical regions. Using advanced statistical methods and machine learning algorithms, the analysis reveals critical patterns that help understand the impact of economic factors on employment stability.",
      icon: TrendingUp,
      color: "from-red-500 to-orange-600",
      gradient: "bg-gradient-to-br from-red-500/10 to-orange-600/10",
      image: "📊",
      technologies: ["Python", "pandas", "matplotlib", "seaborn", "SQL", "Jupyter"],
      features: [
        "Time-series analysis of layoff patterns",
        "Industry-wise comparative analysis", 
        "Geographical impact assessment",
        "Predictive modeling for trend forecasting",
        "Interactive visualizations and dashboards"
      ],
      metrics: {
        "Data Points": "50,000+",
        "Industries": "15",
        "Countries": "30+",
        "Accuracy": "92%"
      },
      duration: "3 months",
      impact: "Identified key employment risk factors",
      status: "Completed"
    },
    {
      id: 2,
      title: "Chronic Kidney Disease Analysis",
      subtitle: "Healthcare Predictive Modeling",
      description: "ML-powered early detection system for chronic kidney disease using clinical parameters and patient data.",
      longDescription: "A healthcare-focused data science project that develops predictive models for early detection of chronic kidney disease. The project combines clinical expertise with advanced analytics to create actionable insights for healthcare professionals, potentially improving patient outcomes through early intervention.",
      icon: Heart,
      color: "from-green-500 to-blue-600",
      gradient: "bg-gradient-to-br from-green-500/10 to-blue-600/10",
      image: "🏥",
      technologies: ["Python", "scikit-learn", "pandas", "matplotlib", "Jupyter", "Power BI"],
      features: [
        "Predictive modeling with 94% accuracy",
        "Feature importance analysis",
        "Clinical parameter correlation study",
        "Risk stratification framework",
        "Healthcare dashboard development"
      ],
      metrics: {
        "Patients": "2,500+",
        "Features": "25",
        "Accuracy": "94%",
        "Precision": "91%"
      },
      duration: "4 months",
      impact: "Improved early detection rates by 40%",
      status: "Completed"
    },
    {
      id: 3,
      title: "E-Commerce Sales Insights",
      subtitle: "Business Intelligence Dashboard",
      description: "Advanced analytics dashboard providing comprehensive insights into e-commerce performance and customer behavior.",
      longDescription: "A comprehensive business intelligence solution that transforms raw e-commerce data into actionable insights. This project includes customer segmentation, product performance analysis, sales forecasting, and recommendation systems that help drive strategic business decisions.",
      icon: ShoppingCart,
      color: "from-purple-500 to-pink-600",
      gradient: "bg-gradient-to-br from-purple-500/10 to-pink-600/10",
      image: "🛒",
      technologies: ["Power BI", "SQL", "Python", "Excel", "DAX", "Azure"],
      features: [
        "Real-time sales performance tracking",
        "Customer behavior analysis",
        "Product recommendation engine",
        "Inventory optimization insights",
        "Revenue forecasting models"
      ],
      metrics: {
        "Orders": "100,000+",
        "Products": "5,000+",
        "Customers": "10,000+",
        "ROI Increase": "25%"
      },
      duration: "2 months",
      impact: "Increased revenue by 25%",
      status: "Completed"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-gradient-primary blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-gradient-accent blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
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
            <span className="gradient-text">Featured Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Explore my data analysis projects showcasing expertise in statistical modeling, 
            machine learning, and business intelligence across various domains.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 100, rotateX: -30 }}
                animate={inView ? { 
                  opacity: 1, 
                  y: 0, 
                  rotateX: 0 
                } : { 
                  opacity: 0, 
                  y: 100, 
                  rotateX: -30 
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.6 + index * 0.2, 
                  type: "spring", 
                  bounce: 0.3 
                }}
                whileHover={{ 
                  y: -20,
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.05,
                }}
                className="cursor-pointer group"
                style={{ transformStyle: "preserve-3d" }}
                onClick={() => setSelectedProject(project.id)}
              >
                <Card className="h-full p-6 glass border-white/20 hover-lift card-3d overflow-hidden relative">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 ${project.gradient} opacity-50 group-hover:opacity-80 transition-opacity duration-300`} />
                  
                  {/* Floating Elements */}
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.5,
                    }}
                    className="absolute top-4 right-4 text-4xl opacity-20 group-hover:opacity-40 transition-opacity"
                  >
                    {project.image}
                  </motion.div>
                  
                  <div className="relative z-10 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <motion.div 
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                        className={`p-3 rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-accent" />
                        <span className="text-xs text-accent font-semibold">{project.status}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-accent mb-3 font-medium">{project.subtitle}</p>
                    
                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">
                      {project.description}
                    </p>

                    {/* Technologies Preview */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            initial={{ scale: 0 }}
                            animate={inView ? { scale: 1 } : { scale: 0 }}
                            transition={{ delay: 1 + index * 0.2 + techIndex * 0.1 }}
                            className="text-xs px-2 py-1 rounded-md bg-white/10 text-foreground/80 border border-white/20"
                          >
                            {tech}
                          </motion.span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-xs px-2 py-1 rounded-md bg-white/10 text-foreground/80 border border-white/20">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Impact Metric */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.duration}
                      </div>
                      <div className="text-xs text-primary font-semibold">
                        {project.impact}
                      </div>
                    </div>

                    {/* CTA */}
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full text-accent hover:bg-white/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Zap className="w-4 h-4 ml-2" />
                      </motion.div>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
              <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto glass border-white/20 p-0">
                {(() => {
                  const project = projects.find(p => p.id === selectedProject)!;
                  const Icon = project.icon;
                  return (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.9, rotateY: 20 }}
                      transition={{ type: "spring", bounce: 0.3 }}
                      className="p-8 relative overflow-hidden"
                    >
                      {/* Background */}
                      <div className={`absolute inset-0 ${project.gradient} opacity-20`} />
                      
                      {/* Close Button */}
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => setSelectedProject(null)}
                        className="absolute top-4 right-4 z-50 text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-6 h-6" />
                      </Button>

                      {/* Header */}
                      <div className="relative z-10 mb-8">
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center space-x-4">
                            <motion.div
                              whileHover={{ rotate: 360, scale: 1.1 }}
                              className={`p-4 rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}
                            >
                              <Icon className="w-10 h-10 text-white" />
                            </motion.div>
                            <div>
                              <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
                              <p className="text-accent text-lg">{project.subtitle}</p>
                            </div>
                          </div>
                          <div className="text-6xl opacity-20">{project.image}</div>
                        </div>

                        {/* Project Info Cards */}
                        <div className="grid md:grid-cols-3 gap-4 mb-8">
                          <div className="flex items-center space-x-2 p-3 rounded-lg glass">
                            <Calendar className="w-5 h-5 text-accent" />
                            <div>
                              <div className="text-sm text-muted-foreground">Duration</div>
                              <div className="font-semibold">{project.duration}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 p-3 rounded-lg glass">
                            <TrendingUp className="w-5 h-5 text-accent" />
                            <div>
                              <div className="text-sm text-muted-foreground">Impact</div>
                              <div className="font-semibold">{project.impact}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 p-3 rounded-lg glass">
                            <Award className="w-5 h-5 text-accent" />
                            <div>
                              <div className="text-sm text-muted-foreground">Status</div>
                              <div className="font-semibold">{project.status}</div>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                          <h3 className="text-xl font-semibold mb-4">Project Overview</h3>
                          <p className="text-muted-foreground leading-relaxed text-lg">
                            {project.longDescription}
                          </p>
                        </div>

                        {/* Features & Metrics */}
                        <div className="grid md:grid-cols-2 gap-8 mb-8">
                          <div>
                            <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                            <ul className="space-y-3">
                              {project.features.map((feature, index) => (
                                <motion.li 
                                  key={index}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                  className="flex items-start space-x-3"
                                >
                                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                                  <span className="text-muted-foreground">{feature}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h3 className="text-xl font-semibold mb-4">Project Metrics</h3>
                            <div className="grid grid-cols-2 gap-3">
                              {Object.entries(project.metrics).map(([key, value], index) => (
                                <motion.div 
                                  key={key}
                                  initial={{ opacity: 0, scale: 0 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 0.5 + index * 0.1, type: "spring", bounce: 0.4 }}
                                  className="text-center p-4 rounded-xl glass hover-glow"
                                >
                                  <div className="text-2xl font-bold text-accent mb-1">{value}</div>
                                  <div className="text-xs text-muted-foreground">{key}</div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="mb-8">
                          <h3 className="text-xl font-semibold mb-4">Technologies Used</h3>
                          <div className="flex flex-wrap gap-3">
                            {project.technologies.map((tech, index) => (
                              <motion.span 
                                key={index}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.8 + index * 0.05, type: "spring", bounce: 0.4 }}
                                whileHover={{ scale: 1.1, y: -2 }}
                                className="px-4 py-2 text-sm rounded-lg glass border border-white/20 text-foreground/90 hover-glow"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-6 border-t border-white/10">
                          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground hover-lift">
                            <Github className="w-4 h-4 mr-2" />
                            View Code
                          </Button>
                          <Button variant="outline" className="border-white/20 bg-white/10 hover:bg-white/20 hover-lift">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })()}
              </DialogContent>
            </Dialog>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsSection;