import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-background/80 backdrop-blur-sm border-t border-border py-8 px-4"
    >
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground text-sm">
          © {currentYear} Selva Sheeba. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;