import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does a website take to build?",
    answer: "A standard business website typically takes 2-3 weeks from discovery to launch. E-commerce and custom web applications may take 4-8 weeks depending on the complexity of the requirements."
  },
  {
    question: "How many revisions do I get?",
    answer: "We offer 2-3 major revision rounds during the design phase to ensure we capture your vision perfectly. Minor tweaks during development are always accommodated within reason."
  },
  {
    question: "Do you provide hosting?",
    answer: "Yes, we offer premium, high-speed hosting solutions on top-tier infrastructure like Vercel, AWS, or specialized WordPress hosting depending on your stack, ensuring maximum uptime."
  },
  {
    question: "Do you register the domain?",
    answer: "We can guide you through the domain registration process or handle it for you. The domain will always be registered in your name so you retain full ownership."
  },
  {
    question: "Is SEO included in your packages?",
    answer: "Yes, all our websites come with on-page SEO best practices included: optimized meta tags, fast loading speeds, clean semantic code, and responsive design. Advanced content SEO is offered as a separate service."
  },
  {
    question: "What if I need changes later?",
    answer: "We provide 1-3 months of free post-launch support depending on your plan. After that, we offer affordable ongoing maintenance packages for continuous updates and security patches."
  },
  {
    question: "Do you work with international clients?",
    answer: "Absolutely. While we are an Indian-based agency, we work with clients globally. We are highly responsive and adaptive to different time zones for seamless communication."
  },
  {
    question: "What technologies do you use?",
    answer: "We use modern, cutting-edge technologies suited to the project. For custom sites, we prefer React, Next.js, and Tailwind CSS. For e-commerce, we use Shopify. We also build on WordPress when a traditional CMS is required."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="sticky top-32"
            >
              <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">FAQ</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">Got Questions?</h3>
              <p className="text-lg text-muted-foreground mb-8">
                Everything you need to know about our web development process and services.
              </p>
              <div className="p-6 rounded-2xl bg-card border border-border">
                <p className="font-semibold mb-2">Still have questions?</p>
                <p className="text-sm text-muted-foreground mb-4">We're happy to discuss your specific needs.</p>
                <a href="#contact" className="text-primary font-medium hover:underline flex items-center gap-1">
                  Contact our team &rarr;
                </a>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-2/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
            >
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/50 transition-colors"
                  >
                    <AccordionTrigger className="text-left font-display font-semibold text-lg hover:no-underline hover:text-primary py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}