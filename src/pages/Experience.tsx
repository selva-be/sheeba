import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Calendar, MapPin, ExternalLink, TrendingUp, Users, BookOpen, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  const experiences = [
    {
      id: 1,
      title: "Data Analyst Intern",
      company: "TechnoHacks EduTech",
      location: "Remote",
      period: "2024 - Present",
      type: "Internship",
      description: "Developing advanced data analysis solutions and creating comprehensive visualization dashboards for educational technology insights.",
      achievements: [
        "Analyzed complex datasets to identify learning pattern trends",
        "Created interactive Power BI dashboards increasing data accessibility by 60%",
        "Implemented Python scripts for automated data processing and reporting",
        "Collaborated with cross-functional teams to deliver actionable insights"
      ],
      technologies: ["Python", "Power BI", "SQL", "pandas", "matplotlib"],
      icon: TrendingUp,
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "Mathematics Teacher",
      company: "Various Educational Institutions",
      location: "Nagercoil, Tamil Nadu",
      period: "2022 - 2024",
      type: "Full-time",
      description: "Taught advanced mathematics concepts and developed analytical thinking skills in students while incorporating data-driven teaching methodologies.",
      achievements: [
        "Improved student performance by 35% through data-driven teaching methods",
        "Developed custom Excel tools for grade tracking and performance analysis",
        "Created statistical models to predict student success patterns",
        "Mentored students in mathematical problem-solving and logical reasoning"
      ],
      technologies: ["Excel", "Statistical Analysis", "Data Visualization", "Educational Technology"],
      icon: BookOpen,
      color: "from-green-500 to-teal-600"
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
            <span className="gradient-text">Professional Experience</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A journey combining mathematical expertise with data analysis skills, 
            driving insights and education excellence.
          </motion.p>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-full ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                  <Card className="p-8 glass border-white/20 hover-lift card-3d overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-5`} />
                    
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                        <div className="flex items-start space-x-4 mb-4 md:mb-0">
                          <div className={`p-3 rounded-xl bg-gradient-to-br ${exp.color} shadow-lg flex-shrink-0`}>
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold mb-2">{exp.title}</h2>
                            <div className="space-y-1">
                              <div className="flex items-center text-primary">
                                <Briefcase className="w-4 h-4 mr-2" />
                                <span className="font-semibold">{exp.company}</span>
                              </div>
                              <div className="flex items-center text-muted-foreground">
                                <MapPin className="w-4 h-4 mr-2" />
                                <span>{exp.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center text-accent mb-1">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span className="font-semibold">{exp.period}</span>
                          </div>
                          <span className="inline-block px-3 py-1 text-xs rounded-full bg-primary/20 text-primary border border-primary/20">
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold mb-3 flex items-center">
                          <Award className="w-5 h-5 mr-2 text-accent" />
                          Key Achievements
                        </h3>
                        <div className="grid md:grid-cols-2 gap-3">
                          {exp.achievements.map((achievement, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ x: -20, opacity: 0 }}
                              animate={inView ? { x: 0, opacity: 1 } : {}}
                              transition={{ delay: idx * 0.1 + 0.3 }}
                              className="flex items-start space-x-3"
                            >
                              <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                              <span className="text-sm text-foreground/80">{achievement}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Technologies & Tools</h3>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, idx) => (
                            <motion.span
                              key={idx}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={inView ? { scale: 1, opacity: 1 } : {}}
                              transition={{ delay: idx * 0.05 + 0.5 }}
                              className="px-3 py-1 text-sm rounded-full bg-white/10 border border-white/20 text-foreground/90 hover:bg-white/20 transition-colors"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20 text-center"
        >
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 gradient-text">Ready for New Challenges</h2>
            <p className="text-lg text-muted-foreground mb-8">
              I'm actively seeking opportunities to apply my analytical skills and educational background 
              to drive data-driven decisions in dynamic organizations. Let's discuss how I can contribute 
              to your team's success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow hover-lift"
              >
                <Users className="w-5 h-5 mr-2" />
                View My Projects
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/20 bg-white/10 text-foreground hover:bg-white/20 backdrop-blur-sm hover-lift"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                Download Resume
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;