import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, BookOpen, Award, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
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

  const timelineData = [
    {
      year: "2024",
      title: "Data Analyst Intern",
      organization: "TechnoHacks EduTech",
      description: "Developed advanced data analysis solutions and visualization dashboards",
      icon: TrendingUp,
      type: "experience"
    },
    {
      year: "2022-2024",
      title: "Mathematics Teacher",
      organization: "Various Educational Institutions",
      description: "Taught advanced mathematics concepts and developed analytical thinking in students",
      icon: BookOpen,
      type: "experience"
    },
    {
      year: "2021",
      title: "Master of Science in Mathematics",
      organization: "University",
      description: "Specialized in statistical analysis and mathematical modeling",
      icon: GraduationCap,
      type: "education"
    },
    {
      year: "2019",
      title: "Bachelor of Science in Mathematics", 
      organization: "University",
      description: "Strong foundation in mathematical principles and analytical thinking",
      icon: Award,
      type: "education"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="gradient-text">About Me</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A dedicated data analyst with a passion for uncovering insights from complex datasets 
            and a strong educational background in mathematics.
          </motion.p>
        </motion.div>

        {/* Bio Section */}
        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-20"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-bold mb-6 gradient-text">My Journey</h2>
              <div className="space-y-4 text-lg text-foreground/80">
                <p>
                  With a Master's degree in Mathematics and hands-on experience as both an educator 
                  and data analyst, I bring a unique perspective to data analysis that combines 
                  theoretical knowledge with practical application.
                </p>
                <p>
                  My background in mathematics education has honed my ability to break down complex 
                  problems into manageable components and communicate insights clearly to diverse audiences.
                </p>
                <p>
                  I specialize in statistical analysis, data visualization, and machine learning, 
                  with expertise in Python, SQL, Power BI, and R. My goal is to help organizations 
                  make data-driven decisions that drive growth and innovation.
                </p>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-2xl bg-gradient-primary opacity-20 animate-pulse" />
                <div className="absolute inset-4 rounded-xl glass border border-white/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center">
                      <TrendingUp className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Data-Driven</h3>
                    <p className="text-muted-foreground">Turning insights into action</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Education & Experience Timeline</span>
          </motion.h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-primary rounded-full" />
            
            <div className="space-y-12">
              {timelineData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`flex items-center ${
                      index % 2 === 0 ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? "pl-8" : "pr-8"}`}>
                      <Card className="p-6 glass border-white/20 hover-lift card-3d">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-full ${
                            item.type === 'education' 
                              ? 'bg-secondary/20 text-secondary-foreground' 
                              : 'bg-accent/20 text-accent'
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-accent font-semibold mb-1">{item.year}</div>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-primary font-medium mb-2">{item.organization}</p>
                            <p className="text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                    
                    {/* Timeline Node */}
                    <div className="relative flex items-center justify-center">
                      <div className="w-4 h-4 bg-primary rounded-full border-4 border-background shadow-glow" />
                    </div>
                    
                    <div className="w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Skills Highlight */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8">
            <span className="gradient-text">Core Competencies</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Statistical Analysis", "Data Visualization", "Machine Learning", "Problem Solving"].map((skill, index) => (
              <div key={index} className="p-4 rounded-lg glass border border-white/20 hover-glow">
                <div className="font-semibold text-foreground">{skill}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;