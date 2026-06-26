import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Founder, Elite Fitness Gym",
    rating: 5,
    review:
      "Zenvi transformed our online presence completely. Our gym memberships went up 40% in the first month after launch. The site is fast, beautiful, and converts visitors like crazy.",
    avatar: "AM",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Priya Sharma",
    role: "Owner, Urban Brew Cafe",
    rating: 5,
    review:
      "I had a very specific vision for our cafe website and Zenvi nailed it on the first draft. The animations are smooth, the menu section is stunning, and our online orders doubled.",
    avatar: "PS",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Rahul Kapoor",
    role: "CEO, Nova Tech Startup",
    rating: 5,
    review:
      "We needed a landing page that could compete with top SaaS companies globally. Zenvi delivered beyond expectations — our investor pitch just got 10x easier.",
    avatar: "RK",
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Sneha Patel",
    role: "Director, Luxe Fashion Store",
    rating: 5,
    review:
      "Our e-commerce revenue grew by 65% after the redesign. Zenvi's attention to detail on the product pages and checkout flow is unmatched. Every pixel feels intentional.",
    avatar: "SP",
    color: "from-orange-500 to-amber-500",
  },
  {
    name: "Dr. Vikram Nair",
    role: "Owner, Smile Dental Clinic",
    rating: 5,
    review:
      "Patient inquiries through the website tripled after Zenvi built our new site. Professional, clean, and trustworthy — exactly what a medical practice needs online.",
    avatar: "VN",
    color: "from-red-500 to-rose-500",
  },
  {
    name: "Ananya Gupta",
    role: "Agent, Skyline Real Estate",
    rating: 5,
    review:
      "The property listing pages look absolutely premium. Clients now compliment our website before even meeting us in person. Zenvi gave us a serious competitive edge.",
    avatar: "AG",
    color: "from-indigo-500 to-violet-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/8 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-secondary font-bold tracking-widest uppercase text-sm mb-3"
          >
            Client Reviews
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6"
          >
            What Our Clients Say
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Real results from real businesses. Here's what our clients
            experienced working with Zenvi Web Studio.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative bg-card/50 backdrop-blur-md border border-border rounded-2xl p-7 flex flex-col gap-5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
            >
              <div className="absolute top-6 right-7 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-primary" />
              </div>

              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed text-sm flex-1">
                "{t.review}"
              </p>

              <div className="flex items-center gap-4 pt-2 border-t border-border/60">
                <div
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0 shadow-lg`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-display font-semibold text-sm">
                    {t.name}
                  </p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 text-center"
        >
          {[
            { value: "50+", label: "Happy Clients" },
            { value: "5.0", label: "Average Rating" },
            { value: "100%", label: "Satisfaction Rate" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 px-10 py-5 rounded-2xl bg-card/40 backdrop-blur border border-border"
            >
              <span className="text-3xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-muted-foreground text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
