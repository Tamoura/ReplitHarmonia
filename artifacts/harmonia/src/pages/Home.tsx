import React from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight } from "lucide-react";

import heroImg from "../assets/hero.png";
import portfolio1 from "../assets/portfolio-1.png";
import portfolio2 from "../assets/portfolio-2.png";
import portfolio3 from "../assets/portfolio-3.png";
import portfolio4 from "../assets/portfolio-4.png";
import materialsImg from "../assets/materials.png";
import studioImg from "../assets/studio.png";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-[#FDFBF7] overflow-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center mix-blend-difference text-white">
        <Link href="/" className="text-xl font-serif tracking-tight cursor-pointer">
          Harmonia
        </Link>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase">
          <a href="#about" className="hover:opacity-60 transition-opacity duration-300">About</a>
          <a href="#services" className="hover:opacity-60 transition-opacity duration-300">Services</a>
          <a href="#portfolio" className="hover:opacity-60 transition-opacity duration-300">Portfolio</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity duration-300">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-end pb-12 md:pb-24 px-6 md:px-12 bg-[#1A1A1A]">
        <motion.div 
          className="absolute inset-0 w-full h-full"
          style={{ y: y1, opacity }}
        >
          <img 
            src={heroImg} 
            alt="Minimalist concrete timber living room" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80" />
        </motion.div>
        
        <div className="relative z-10 w-full max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-[7rem] font-serif leading-[1.1] tracking-tight text-[#FDFBF7] max-w-4xl"
          >
            Bringing spaces into beautiful order.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-[#FDFBF7]/70 text-lg md:text-xl font-light max-w-md pb-3"
          >
            World-class interior design & architecture studio based in Copenhagen.
          </motion.p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-48 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-center">
          <div className="md:col-span-5">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
                We design spaces that feel unhurried, tactile, and deeply confident.
              </h2>
              <p className="text-lg text-gray-600 mb-6 font-light leading-relaxed">
                At Harmonia, we believe that the best design sits quietly at the intersection of architecture and refined interior execution. Our process is rooted in material honesty—raw concrete meeting warm timber, deliberate white space that breathes.
              </p>
              <p className="text-lg text-gray-600 mb-12 font-light leading-relaxed">
                From initial concept through rigorous schematic design and construction administration, we guide our clients to realize spaces of unparalleled elegance.
              </p>
              <a href="#contact" className="inline-flex items-center gap-3 text-sm uppercase tracking-widest font-medium pb-2 border-b border-black hover:pr-4 transition-all duration-300">
                Discuss a project <MoveRight size={16} />
              </a>
            </FadeIn>
          </div>
          <div className="md:col-span-7">
            <FadeIn delay={0.2}>
              <div className="aspect-[4/5] md:aspect-[3/4] w-full overflow-hidden bg-gray-200">
                <img 
                  src={studioImg} 
                  alt="Harmonia Design Studio" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-48 px-6 md:px-12 bg-[#1A1A1A] text-[#FDFBF7]">
        <div className="max-w-screen-2xl mx-auto">
          <FadeIn>
            <h2 className="text-sm uppercase tracking-widest mb-16 md:mb-24 opacity-60">Methodology</h2>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
            {[
              {
                step: "01",
                title: "Concept & Schematic",
                desc: "We begin by establishing the conceptual narrative and spatial layout, defining the core emotional resonance and architectural intent of the space."
              },
              {
                step: "02",
                title: "Detailed Design",
                desc: "Rigorous attention to detail. Every junction, material transition, and bespoke furniture piece is documented through comprehensive technical drawings."
              },
              {
                step: "03",
                title: "Construction Phase",
                desc: "We act as the client's representative on-site, ensuring the built reality perfectly matches our exacting design standards and uncompromised quality."
              }
            ].map((service, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="border-t border-[#FDFBF7]/20 pt-6">
                  <span className="text-[#FDFBF7]/40 text-sm font-mono mb-4 block">{service.step}</span>
                  <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                  <p className="text-[#FDFBF7]/60 font-light leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 md:py-48 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <FadeIn>
          <h2 className="text-sm uppercase tracking-widest mb-16 md:mb-24 opacity-60">Selected Works</h2>
        </FadeIn>
        
        <div className="flex flex-col gap-24 md:gap-48">
          {/* Project 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-8 order-2 md:order-1">
              <FadeIn>
                <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={portfolio1} 
                    alt="Warm residential living space" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeIn>
            </div>
            <div className="md:col-span-4 order-1 md:order-2">
              <FadeIn delay={0.2}>
                <h3 className="text-3xl font-serif mb-4">The Aalto Residence</h3>
                <p className="text-gray-500 font-light mb-6">Residential — Copenhagen</p>
                <p className="text-sm text-gray-700 leading-relaxed">A sanctuary of calm featuring warm timber accents, plush bespoke furniture, and a neutral palette that invites natural light to sculpt the interior.</p>
              </FadeIn>
            </div>
          </div>

          {/* Project 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-4">
              <FadeIn>
                <h3 className="text-3xl font-serif mb-4">Vela Kitchen</h3>
                <p className="text-gray-500 font-light mb-6">Residential — Milan</p>
                <p className="text-sm text-gray-700 leading-relaxed">A modern minimalist masterpiece defined by fluted timber islands, dark marble countertops, and precise matte black fixtures.</p>
              </FadeIn>
            </div>
            <div className="md:col-span-8">
              <FadeIn delay={0.2}>
                <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={portfolio2} 
                    alt="Modern minimalist kitchen" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Project 3 & 4 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <FadeIn>
              <div className="aspect-[4/3] overflow-hidden bg-gray-200 mb-6">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  src={portfolio3} 
                  alt="Luxury hospitality lobby" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-serif mb-2">The Foundry Hotel</h3>
              <p className="text-gray-500 font-light text-sm">Hospitality — London</p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="aspect-[4/3] overflow-hidden bg-gray-200 mb-6">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  src={portfolio4} 
                  alt="Elegant minimalist bedroom" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-serif mb-2">Lumina Suite</h3>
              <p className="text-gray-500 font-light text-sm">Residential — Stockholm</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-24 md:py-48 bg-[#EBE9E4]">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            <div>
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
                  Bespoke furniture and honest materials.
                </h2>
                <p className="text-lg text-gray-700 font-light leading-relaxed">
                  We believe a space is only as strong as its smallest detail. Our dedicated furniture design team sources the finest honed marble, brushed bronze, and sustainably harvested timber, crafting pieces that anchor the spatial harmony of our interiors.
                </p>
              </FadeIn>
            </div>
            <div>
              <FadeIn delay={0.2}>
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={materialsImg} alt="Bespoke materials" className="w-full h-full object-cover" />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-48 px-6 md:px-12 max-w-screen-md mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-serif mb-6">Initiate a dialogue.</h2>
            <p className="text-gray-600 font-light">We take on a select number of commissions each year.</p>
          </div>

          <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-8">
              <div>
                <label htmlFor="name" className="block text-sm uppercase tracking-widest mb-3 opacity-60">Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-black outline-none transition-colors rounded-none"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm uppercase tracking-widest mb-3 opacity-60">Email</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-black outline-none transition-colors rounded-none"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="inquiry" className="block text-sm uppercase tracking-widest mb-3 opacity-60">Project Details</label>
                <textarea 
                  id="inquiry"
                  rows={4}
                  className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-black outline-none transition-colors resize-none rounded-none"
                  placeholder="Tell us about your space..."
                ></textarea>
              </div>
            </div>
            <button 
              type="submit"
              className="w-full bg-[#1A1A1A] text-[#FDFBF7] py-5 text-sm uppercase tracking-widest font-medium hover:bg-black transition-colors"
            >
              Submit Inquiry
            </button>
          </form>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-[#FDFBF7] py-12 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-serif tracking-tight">Harmonia</div>
          <div className="flex gap-8 text-sm font-light opacity-60">
            <span>Nyhavn 16, 1051 København, Denmark</span>
            <span>studio@harmoniadesign.com</span>
            <span>+45 33 12 34 56</span>
          </div>
          <div className="text-sm font-light opacity-40">
            &copy; {new Date().getFullYear()} Harmonia Build Interior Design.
          </div>
        </div>
      </footer>

    </main>
  );
}
