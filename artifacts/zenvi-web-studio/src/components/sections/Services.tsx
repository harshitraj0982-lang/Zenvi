import { motion } from "framer-motion";
import { Building2, ShoppingCart, MousePointerClick, Briefcase, RefreshCw, Wrench } from "lucide-react";

const services = [
  {
    title: "Business Websites",
    description: "Professional, corporate websites designed to establish authority and trust.",
    icon: Building2,
  },
  {
    title: "E-commerce Websites",
    description: "High-converting online stores built on modern platforms like Shopify and custom stacks.",
    icon: ShoppingCart,
  },
  {
    title: "Landing Pages",
    description: "Focused, conversion-optimized pages designed for specific marketing campaigns.",
    icon: MousePointerClick,
  },
  {
    title: "Portfolio Websites",
    description: "Elegant showcases for creatives, agencies, and personal brands.",
    icon: Briefcase,
  },
  {
    title: "Website Redesign",
    description: "Modernizing outdated websites with fresh design and improved performance.",
    icon: RefreshCw,
  },
  {
    title: "Website Maintenance",
    description: "Ongoing support, security updates, and performance optimization.",
    icon: Wrench,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">What We Do Best</h3>
          <p className="text-lg text-muted-foreground">
            Comprehensive web development solutions tailored to your specific business needs.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-card border border-border p-8 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <service.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-display font-semibold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}