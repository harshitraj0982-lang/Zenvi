import { motion } from "framer-motion";
import { Search, PenTool, Layout, Code, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    title: "Discovery",
    description: "Understanding your goals",
    icon: Search,
  },
  {
    title: "Planning",
    description: "Strategy & sitemap",
    icon: PenTool,
  },
  {
    title: "Design",
    description: "Wireframes & visual design",
    icon: Layout,
  },
  {
    title: "Development",
    description: "Clean code & build",
    icon: Code,
  },
  {
    title: "Testing",
    description: "Quality assurance",
    icon: CheckCircle,
  },
  {
    title: "Launch",
    description: "Go live & grow",
    icon: Rocket,
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">How We Work</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tight">Our Proven Process</h3>
        </div>

        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-[40px] left-[10%] right-[10%] h-0.5 bg-border z-0">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          {/* Connecting Line - Mobile/Tablet */}
          <div className="lg:hidden absolute top-0 bottom-0 left-[40px] w-0.5 bg-border z-0">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-secondary"
              initial={{ height: "0%" }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex lg:flex-col items-center lg:text-center gap-6 lg:gap-6 relative group"
              >
                <div className="w-20 h-20 lg:w-20 lg:h-20 shrink-0 rounded-full bg-background border-4 border-border flex items-center justify-center text-muted-foreground group-hover:border-primary group-hover:text-primary transition-all duration-300 relative bg-clip-padding">
                  <step.icon className="w-8 h-8" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-sm shadow-lg">
                    {index + 1}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-display font-bold text-lg mb-1">{step.title}</h4>
                  <p className="text-muted-foreground text-sm lg:px-2">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}