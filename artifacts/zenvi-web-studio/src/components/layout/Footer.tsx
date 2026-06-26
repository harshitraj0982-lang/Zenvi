import { Link } from "wouter";
import { Code2, Twitter, Linkedin, Instagram, Github, Facebook } from "lucide-react";

export function Footer() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#080E1C] text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Zenvi
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              We craft luxury digital experiences for businesses that refuse to settle for ordinary. Precision, bold design, and flawless execution.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={() => scrollTo("#about")} className="hover:text-primary transition-colors">About Us</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#portfolio")} className="hover:text-primary transition-colors">Our Work</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#pricing")} className="hover:text-primary transition-colors">Pricing</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#faq")} className="hover:text-primary transition-colors">FAQ</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#contact")} className="hover:text-primary transition-colors">Contact</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={() => scrollTo("#services")} className="hover:text-primary transition-colors">Business Websites</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#services")} className="hover:text-primary transition-colors">E-commerce Stores</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#services")} className="hover:text-primary transition-colors">Landing Pages</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#services")} className="hover:text-primary transition-colors">UI/UX Design</button>
              </li>
              <li>
                <button onClick={() => scrollTo("#services")} className="hover:text-primary transition-colors">Web Maintenance</button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2025 Zenvi Web Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}