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
  Eye
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  const projects = [
    {
      id: 1,
      title: "Global Layoff Analysis",
      subtitle: "Comprehensive Data Analysis Project",
      description: "An in-depth analysis of global layoff trends across industries, revealing key patterns and insights for workforce planning.",
      longDescription: "This comprehensive project analyzes global layoff data from 2020-2024, examining trends across different industries, company sizes, and geographical regions. Using advanced statistical methods and machine learning algorithms, the analysis reveals critical patterns that help understand the impact of economic factors on employment stability.",
      icon: TrendingUp,
      color: "from-red-500 to-orange-600",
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
      team: "Solo Project",
      status: "Completed"
    },
    {
      id: 2,
      title: "Chronic Kidney Disease Analysis",
      subtitle: "Healthcare Data Science Project",
      description: "Machine learning model to predict chronic kidney disease risk using clinical parameters and patient data.",
      longDescription: "A healthcare-focused data science project that develops predictive models for early detection of chronic kidney disease. The project combines clinical expertise with advanced analytics to create actionable insights for healthcare professionals, potentially improving patient outcomes through early intervention.",
      icon: Heart,
      color: "from-green-500 to-blue-600",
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
      team: "Solo Project",
      status: "Completed"
    },
    {
      id: 3,
      title: "E-Commerce Product & Sales Insights",
      subtitle: "Business Intelligence Dashboard",
      description: "Advanced analytics dashboard providing comprehensive insights into e-commerce performance and customer behavior.",
      longDescription: "A comprehensive business intelligence solution that transforms raw e-commerce data into actionable insights. This project includes customer segmentation, product performance analysis, sales forecasting, and recommendation systems that help drive strategic business decisions.",
      icon: ShoppingCart,
      color: "from-purple-500 to-pink-600",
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
      team: "Solo Project", 
      status: "Completed"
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
            <span className="gradient-text">Featured Projects</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my data analysis projects showcasing expertise in statistical modeling, 
            machine learning, and business intelligence across various domains.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  rotateX: 5,
                }}
                className="cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
              >
                <Card className="h-full p-6 glass border-white/20 hover-lift card-3d overflow-hidden">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-5`} />
                  
                  <div className="relative z-10 h-full flex flex-col">
                    {/* Icon & Image */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-4xl">{project.image}</div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-accent mb-3">{project.subtitle}</p>
                    
                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span 
                            key={index}
                            className="text-xs px-2 py-1 rounded-md bg-white/10 text-foreground/80 border border-white/20"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-xs px-2 py-1 rounded-md bg-white/10 text-foreground/80 border border-white/20">
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Status & CTA */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        project.status === 'Completed' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/20' 
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'
                      }`}>
                        {project.status}
                      </span>
                      <Button size="sm" variant="ghost" className="text-accent hover:bg-white/10">
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass border-white/20">
                {(() => {
                  const project = projects.find(p => p.id === selectedProject)!;
                  const Icon = project.icon;
                  return (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="p-6"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center space-x-4">
                          <div className={`p-4 rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}>
                            <Icon className="w-10 h-10 text-white" />
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
                            <p className="text-accent text-lg">{project.subtitle}</p>
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => setSelectedProject(null)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <X className="w-6 h-6" />
                        </Button>
                      </div>

                      {/* Project Info */}
                      <div className="grid md:grid-cols-3 gap-4 mb-6">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5 text-accent" />
                          <span className="text-sm">Duration: {project.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-5 h-5 text-accent" />
                          <span className="text-sm">{project.team}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Database className="w-5 h-5 text-accent" />
                          <span className="text-sm">{project.status}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="mb-6">
                        <h3 className="text-xl font-semibold mb-3">Project Overview</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {project.longDescription}
                        </p>
                      </div>

                      {/* Features & Metrics */}
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h3 className="text-xl font-semibold mb-3">Key Features</h3>
                          <ul className="space-y-2">
                            {project.features.map((feature, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-3">Project Metrics</h3>
                          <div className="grid grid-cols-2 gap-3">
                            {Object.entries(project.metrics).map(([key, value]) => (
                              <div key={key} className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
                                <div className="text-lg font-bold text-accent">{value}</div>
                                <div className="text-xs text-muted-foreground">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="mb-6">
                        <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <span 
                              key={index}
                              className="px-3 py-2 text-sm rounded-lg bg-white/10 border border-white/20 text-foreground/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-4 pt-4 border-t border-white/10">
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                          <Github className="w-4 h-4 mr-2" />
                          View Code
                        </Button>
                        <Button variant="outline" className="border-white/20 bg-white/10 hover:bg-white/20">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </Button>
                      </div>
                    </motion.div>
                  );
                })()}
              </DialogContent>
            </Dialog>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Projects;