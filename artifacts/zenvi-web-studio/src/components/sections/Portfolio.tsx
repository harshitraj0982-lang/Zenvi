import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Elite Fitness Gym",
    category: "Landing Page",
    description: "High-energy landing page driving membership signups with integrated class schedules.",
    image: "/portfolio-gym.png",
    tech: ["React", "Tailwind", "Node.js"],
  },
  {
    title: "Urban Brew Cafe",
    category: "Business Website",
    description: "Cozy and inviting digital presence with an interactive menu and location finder.",
    image: "/portfolio-cafe.png",
    tech: ["Next.js", "Framer Motion"],
  },
  {
    title: "Luxe Fashion Store",
    category: "E-commerce",
    description: "Premium online shopping experience optimized for visual storytelling and sales.",
    image: "/portfolio-fashion.png",
    tech: ["Shopify", "Custom CSS"],
  },
  {
    title: "Skyline Real Estate",
    category: "Listing Platform",
    description: "Advanced property listing platform with powerful filtering and stunning image galleries.",
    image: "/portfolio-realestate.png",
    tech: ["React", "TypeScript"],
  },
  {
    title: "Smile Dental Clinic",
    category: "Medical Website",
    description: "Trust-building clinic website featuring online appointment booking system.",
    image: "/portfolio-dental.png",
    tech: ["WordPress", "Custom Theme"],
  },
  {
    title: "Nova Tech Startup",
    category: "SaaS Website",
    description: "Futuristic SaaS marketing site explaining complex software with engaging visuals.",
    image: "/portfolio-saas.png",
    tech: ["Next.js", "Three.js"],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Our Recent Work</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tight">Crafted with precision.</h3>
          </div>
          <Button variant="outline" className="rounded-full hidden md:inline-flex">
            View All Projects <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback gradient if image doesn't load
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.classList.add('bg-gradient-to-br', 'from-primary/20', 'to-secondary/20');
                  }}
                />
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90">
                    Live Demo <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full bg-transparent border-white/20 text-white hover:bg-white/10">
                    Case Study
                  </Button>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-secondary mb-2">{project.category}</div>
                <h4 className="text-xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h4>
                <p className="text-muted-foreground text-sm mb-6 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(tech => (
                    <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-muted text-muted-foreground font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <Button variant="outline" className="rounded-full w-full">
            View All Projects <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}