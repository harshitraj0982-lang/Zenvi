import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "7,999",
    description: "For small businesses looking to establish an online presence.",
    features: [
      "Up to 5 Pages",
      "Mobile Responsive Design",
      "Basic SEO Setup",
      "Contact Form Integration",
      "1 Month Free Support",
      "Standard Delivery (2 weeks)"
    ],
    highlighted: false,
  },
  {
    name: "Business",
    price: "14,999",
    description: "For growing businesses needing a powerful digital platform.",
    features: [
      "Up to 10 Pages",
      "Custom UI/UX Design",
      "Advanced SEO Optimization",
      "CMS Integration (Blog/News)",
      "Performance Optimization",
      "3 Months Free Support",
      "Priority Delivery (3 weeks)"
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "29,999+",
    description: "For enterprises demanding high-end custom web applications.",
    features: [
      "Unlimited Pages",
      "E-commerce / Web App Features",
      "Custom Backend Development",
      "Third-party API Integrations",
      "Advanced Animations",
      "1 Year Free Support",
      "Dedicated Project Manager"
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-muted/30 relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">Simple, Transparent Pricing</h3>
          <p className="text-lg text-muted-foreground">
            No hidden fees. Premium quality tailored to your budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 bg-card/50 backdrop-blur-xl border ${
                plan.highlighted 
                  ? 'border-primary shadow-[0_0_40px_-15px_rgba(37,99,235,0.4)] scale-100 md:scale-105 z-10' 
                  : 'border-border scale-100 z-0 hover:border-primary/50 transition-colors'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h4 className="text-2xl font-display font-bold mb-2">{plan.name}</h4>
                <p className="text-muted-foreground text-sm mb-6 min-h-[40px]">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-muted-foreground">₹</span>
                  <span className="text-5xl font-display font-bold tracking-tight">{plan.price}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.highlighted ? 'text-primary' : 'text-secondary'}`} />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full rounded-full h-12 ${
                  plan.highlighted 
                    ? 'bg-primary hover:bg-primary/90 text-primary-foreground' 
                    : 'bg-muted hover:bg-secondary hover:text-secondary-foreground text-foreground'
                }`}
              >
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}