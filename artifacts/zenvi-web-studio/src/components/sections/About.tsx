import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Counter({ end, suffix = "", text }: { end: number; suffix?: string; text: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start > end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="flex flex-col items-center md:items-start p-6 rounded-2xl bg-card border border-border">
      <span className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
        {count}{suffix}
      </span>
      <span className="text-muted-foreground font-medium text-center md:text-left">{text}</span>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-3">
              About Zenvi Web Studio
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
              We build digital experiences that <span className="text-primary">elevate brands.</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              We are a professional web development agency focused on creating beautiful, responsive websites that help businesses grow. With a passion for clean code and stunning design, we turn ideas into powerful digital products.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our team doesn't just write code; we craft solutions designed to convert visitors into customers, combining aesthetics with robust engineering.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="sm:col-span-2">
              <Counter end={50} suffix="+" text="Projects Delivered" />
            </div>
            <Counter end={100} suffix="%" text="Client Satisfaction" />
            <Counter end={5} suffix="+" text="Years Experience" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}