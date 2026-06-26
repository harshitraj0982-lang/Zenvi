import { motion } from "framer-motion";
import { Sparkles, Smartphone, Zap, Search, Tag, Headphones } from "lucide-react";

const features = [
  {
    title: "Modern UI/UX",
    description: "Interfaces designed not just to look good, but to provide intuitive, frictionless user experiences.",
    icon: Sparkles,
  },
  {
    title: "Mobile Responsive",
    description: "Flawless rendering across all devices. We ensure your site looks perfect on phones, tablets, and desktops.",
    icon: Smartphone,
  },
  {
    title: "Fast Performance",
    description: "Optimized code and assets for lightning-fast load times. Because every second costs conversions.",
    icon: Zap,
  },
  {
    title: "SEO Optimized",
    description: "Built with search engines in mind from day one, helping your business rank higher organically.",
    icon: Search,
  },
  {
    title: "Affordable Pricing",
    description: "Premium quality without the agency bloat. Transparent pricing tailored for businesses of all sizes.",
    icon: Tag,
  },
  {
    title: "Ongoing Support",
    description: "We don't just launch and leave. We provide continuous support, updates, and maintenance.",
    icon: Headphones,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export function WhyChooseUs() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Why Choose Us</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">The Zenvi Advantage</h3>
          <p className="text-lg text-muted-foreground">
            We combine technical excellence with striking design to deliver products that stand out.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card/50 backdrop-blur-md border border-border p-8 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="text-xl font-display font-semibold mb-3">{feature.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}