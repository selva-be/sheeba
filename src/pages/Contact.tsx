import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Send, 
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Calendar
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const { toast } = useToast();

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

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "selva.sheeba@email.com",
      href: "mailto:selva.sheeba@email.com",
      description: "Send me an email anytime"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "linkedin.com/in/selva-sheeba",
      href: "https://linkedin.com/in/selva-sheeba",
      description: "Let's connect professionally"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Nagercoil, Tamil Nadu",
      href: "#",
      description: "Available for remote work"
    },
    {
      icon: Calendar,
      title: "Schedule",
      value: "Book a Meeting",
      href: "#",
      description: "Let's discuss opportunities"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 2000);
  };

  const isFormValid = formData.name && formData.email && formData.subject && formData.message;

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
            <span className="gradient-text">Get In Touch</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to turn data into insights? Let's discuss how I can help your organization 
            make data-driven decisions that drive growth and innovation.
          </motion.p>
        </motion.div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
            <h2 className="text-2xl font-bold mb-6 gradient-text">Let's Connect</h2>
            
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  className="cursor-pointer"
                >
                  <Card className="p-6 glass border-white/20 hover-lift hover:border-primary/30 transition-colors">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 rounded-lg bg-primary/20 border border-primary/20">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        <p className="text-primary text-sm mb-1">{info.value}</p>
                        <p className="text-xs text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}

            {/* Social Links */}
            <motion.div variants={itemVariants} className="pt-6">
              <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
              <div className="flex space-x-4">
                <Button 
                  size="icon" 
                  variant="outline"
                  className="border-white/20 bg-white/10 hover:bg-white/20 hover:border-primary/30"
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline"
                  className="border-white/20 bg-white/10 hover:bg-white/20 hover:border-primary/30"
                >
                  <Github className="w-5 h-5" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline"
                  className="border-white/20 bg-white/10 hover:bg-white/20 hover:border-primary/30"
                >
                  <Mail className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card className="p-8 glass border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <MessageSquare className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Send a Message</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="glass border-white/20 bg-white/5 focus:border-primary/50"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      className="glass border-white/20 bg-white/5 focus:border-primary/50"
                      required
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What's this about?"
                    className="glass border-white/20 bg-white/5 focus:border-primary/50"
                    required
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or opportunity..."
                    rows={6}
                    className="glass border-white/20 bg-white/5 focus:border-primary/50 resize-none"
                    required
                  />
                </div>

                {/* Form Validation Feedback */}
                {!isFormValid && formData.name && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 text-yellow-400 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>Please fill in all required fields</span>
                  </motion.div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed shadow-glow hover-lift"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </div>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20 text-center"
        >
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 gradient-text">Let's Build Something Amazing</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you're looking for a data analyst, need help with a specific project, 
              or want to discuss potential opportunities, I'm here to help. I respond to all 
              messages within 24 hours and am always excited to take on new challenges.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Quick Response</h3>
                <p className="text-sm text-muted-foreground">24-hour response time</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Clear Communication</h3>
                <p className="text-sm text-muted-foreground">Detailed project discussions</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Flexible Schedule</h3>
                <p className="text-sm text-muted-foreground">Available for meetings</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;