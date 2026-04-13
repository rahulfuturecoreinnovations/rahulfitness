/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Dumbbell, 
  CheckCircle2, 
  Instagram, 
  Youtube, 
  MessageCircle, 
  ArrowRight, 
  Star, 
  Menu, 
  X,
  Award,
  Zap,
  Users,
  Clock,
  TrendingUp,
  ShieldCheck,
  Target
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Results', href: '#transformations' },
    { name: 'Programs', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-zinc-950/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <div className="bg-brand p-2 rounded-sm group-hover:skew-x-12 transition-transform duration-300">
            <Dumbbell className="w-6 h-6 text-black" />
          </div>
          <span className="font-display text-3xl tracking-tight uppercase leading-none">
            Rahul<span className="text-brand">Fitness</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-xs font-bold text-zinc-400 hover:text-brand transition-all uppercase tracking-[0.2em]">
              {link.name}
            </a>
          ))}
          <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" className="bg-white hover:bg-brand text-black px-8 py-3 rounded-sm text-xs font-black transition-all hover:-translate-y-1 active:translate-y-0 uppercase tracking-widest">
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-zinc-100 p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-zinc-950 z-40 p-10 flex flex-col justify-center gap-8 md:hidden"
          >
            <button className="absolute top-8 right-6 text-zinc-100" onClick={() => setIsMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-6xl text-zinc-100 uppercase italic tracking-tighter hover:text-brand transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" className="bg-brand text-black p-6 rounded-sm text-center font-black uppercase tracking-widest mt-10">
              Join WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-zinc-950">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 bg-grid" />
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
          alt="Fitness Background" 
          className="w-full h-full object-cover opacity-20 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-zinc-950 to-zinc-950" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-brand" />
            <span className="text-brand text-xs font-black tracking-[0.4em] uppercase">
              Elite Performance Coaching
            </span>
            <div className="h-[1px] w-12 bg-brand" />
          </div>
          
          <h1 className="heading-xl mb-10">
            Forge Your <br />
            <span className="text-brand italic text-glow font-light">Elite</span> <br />
            Physique
          </h1>
          
          <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl mb-12 font-medium leading-relaxed">
            Science-backed training. Sustainable nutrition. Unmatched results. Join the elite 1% who actually finish what they start.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#pricing" className="group relative w-full sm:w-auto bg-brand text-black px-12 py-6 rounded-sm text-lg font-black transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 overflow-hidden">
              <span className="relative z-10">START TRANSFORMATION</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform" />
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="#transformations" className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-white px-12 py-6 rounded-sm text-lg font-bold transition-all border border-white/10 uppercase tracking-widest">
              View Results
            </a>
          </div>
        </motion.div>

        {/* Scrolling Text Marquee */}
        <div className="absolute bottom-10 left-0 w-full overflow-hidden whitespace-nowrap opacity-5 pointer-events-none">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="font-display text-[10rem] uppercase italic flex gap-20"
          >
            <span>No Excuses</span>
            <span>Pure Results</span>
            <span>Elite Coaching</span>
            <span>No Excuses</span>
            <span>Pure Results</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 rounded-sm overflow-hidden border-l-4 border-brand">
              <img 
                src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop" 
                alt="Coach Rahul" 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-brand/20 -z-10" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand/10 -z-10" />
            
            <div className="absolute bottom-8 left-8 glass-card p-6 rounded-sm">
              <div className="font-display text-4xl text-brand leading-none">08+</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-white/60">Years Pro Exp.</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="text-brand text-xs font-black tracking-[0.4em] uppercase mb-4">The Architect</div>
            <h2 className="font-display text-6xl md:text-8xl uppercase italic tracking-tighter leading-[0.9] mb-10">
              Rahul <br />
              <span className="text-brand">Fitness Coach</span>
            </h2>
            <p className="text-zinc-400 text-xl mb-8 leading-relaxed font-light">
              I don't sell gym memberships. I sell <span className="text-white font-bold">outcomes</span>. My methodology is built on the intersection of biomechanics, nutritional science, and psychological fortitude.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              {[
                { icon: <ShieldCheck className="w-6 h-6 text-brand" />, title: 'Certified Expert', desc: 'ACE & NASM Accredited' },
                { icon: <Target className="w-6 h-6 text-brand" />, title: 'Precision Driven', desc: 'Data-backed programming' },
                { icon: <TrendingUp className="w-6 h-6 text-brand" />, title: 'Proven Results', desc: '500+ Transformations' },
                { icon: <Users className="w-6 h-6 text-brand" />, title: 'Elite Community', desc: 'Join a network of winners' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">{item.title}</h4>
                    <p className="text-zinc-500 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#services" className="group inline-flex items-center gap-4 text-white font-black uppercase tracking-[0.2em] text-sm border-b-2 border-brand pb-2 hover:text-brand transition-all">
              Explore The Methodology <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface TransformationCardProps {
  key?: React.Key;
  before: string;
  after: string;
  name: string;
  result: string;
}

const TransformationCard = ({ before, after, name, result }: TransformationCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative bg-zinc-900/50 border border-white/5 p-4 rounded-sm hover:border-brand/30 transition-all duration-500"
  >
    <div className="grid grid-cols-2 gap-2 mb-6">
      <div className="relative aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
        <img src={before} alt="Before" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute top-0 left-0 bg-black text-[10px] font-black px-3 py-1 uppercase tracking-widest">Before</div>
      </div>
      <div className="relative aspect-[3/4] overflow-hidden">
        <img src={after} alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute top-0 left-0 bg-brand text-black text-[10px] font-black px-3 py-1 uppercase tracking-widest">After</div>
      </div>
    </div>
    <div className="flex justify-between items-end">
      <div>
        <h4 className="font-display text-3xl text-white uppercase italic leading-none mb-1">{name}</h4>
        <p className="text-brand text-[10px] font-black uppercase tracking-widest">{result}</p>
      </div>
      <div className="h-10 w-10 border border-white/10 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all">
        <ArrowRight className="w-4 h-4 text-white group-hover:text-black" />
      </div>
    </div>
  </motion.div>
);

const Transformations = () => {
  const data = [
    { 
      name: 'Vikram S.', 
      result: '-15kg in 90 Days', 
      before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop', 
      after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop' 
    },
    { 
      name: 'Ananya R.', 
      result: 'Lean Recomposition', 
      before: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop', 
      after: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop' 
    },
    { 
      name: 'Rohit K.', 
      result: 'Massive Size Gain', 
      before: 'https://images.unsplash.com/photo-1517838276537-c2251814e56f?q=80&w=2070&auto=format&fit=crop', 
      after: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop' 
    },
  ];

  return (
    <section id="transformations" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="text-brand text-xs font-black tracking-[0.4em] uppercase mb-4">Wall of Fame</div>
            <h2 className="font-display text-7xl md:text-9xl uppercase italic tracking-tighter leading-[0.8]">
              Real <span className="text-brand">Impact</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-sm text-lg font-medium">
            The mirror doesn't lie. These are the results of discipline, consistency, and elite programming.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {data.map((item, i) => (
            <TransformationCard 
              key={i} 
              before={item.before} 
              after={item.after} 
              name={item.name} 
              result={item.result} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <Zap className="w-10 h-10" />, title: 'Fat Loss', desc: 'Aggressive fat oxidation while maintaining metabolic health and muscle density.' },
    { icon: <Dumbbell className="w-10 h-10" />, title: 'Hypertrophy', desc: 'Strategic volume and progressive overload for maximum aesthetic muscle growth.' },
    { icon: <Target className="w-10 h-10" />, title: '1-on-1 Coaching', desc: 'Direct access to Rahul for form reviews, mindset shifts, and weekly adjustments.' },
    { icon: <Clock className="w-10 h-10" />, title: 'Elite Nutrition', desc: 'Performance-focused fueling protocols that eliminate guesswork and cravings.' },
  ];

  return (
    <section id="services" className="py-32 bg-zinc-950 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 overflow-hidden rounded-sm">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 bg-zinc-950 hover:bg-zinc-900/50 transition-all group"
            >
              <div className="text-brand mb-10 group-hover:scale-110 transition-transform duration-500">{s.icon}</div>
              <h3 className="font-display text-4xl text-white uppercase italic mb-6">{s.title}</h3>
              <p className="text-zinc-500 leading-relaxed font-medium">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Sameer K.', text: 'The 90-day program changed my life. Rahul is not just a coach; he is a mentor who understands the science of body transformation.', role: 'Business Owner' },
    { name: 'Priya M.', text: 'I was stuck at a plateau for years. Within 4 weeks of Rahul\'s elite programming, I saw more progress than the last 2 years combined.', role: 'Tech Lead' },
    { name: 'Karan J.', text: 'The nutrition protocol is a game changer. No more starving, just pure performance and steady fat loss. Highly recommended.', role: 'Athlete' },
  ];

  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <div className="text-brand text-xs font-black tracking-[0.4em] uppercase mb-4">Elite Feedback</div>
          <h2 className="font-display text-7xl md:text-9xl uppercase italic tracking-tighter leading-[0.8]">
            The <span className="text-brand">Verdict</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-zinc-900/30 border border-white/5 rounded-sm relative group hover:border-brand/20 transition-all"
            >
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-brand text-brand" />)}
              </div>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed italic font-light">"{r.text}"</p>
              <div>
                <div className="font-display text-2xl text-white uppercase italic leading-none mb-1">{r.name}</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-brand">{r.role}</div>
              </div>
              <div className="absolute top-10 right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <Users className="w-16 h-16 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { name: 'Basic', price: '2,999', period: 'Monthly', features: ['Custom Workout Plan', 'Nutrition Guide', 'Email Support', 'Weekly Check-ins'] },
    { name: 'Elite', price: '7,499', period: '90 Days', features: ['Everything in Basic', 'Personalized Diet Plan', 'WhatsApp Support', 'Video Form Correction'], popular: true },
    { name: 'Ultimate', price: '12,999', period: '6 Months', features: ['Everything in Elite', 'Supplement Guide', '24/7 Priority Support', 'Monthly Lifestyle Audit'] },
  ];

  return (
    <section id="pricing" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <div className="text-brand text-xs font-black tracking-[0.4em] uppercase mb-4">Investment</div>
          <h2 className="font-display text-7xl md:text-9xl uppercase italic tracking-tighter leading-[0.8]">
            Choose Your <span className="text-brand">Path</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative p-12 rounded-sm border ${p.popular ? 'bg-brand border-brand' : 'bg-zinc-900/50 border-white/5'} flex flex-col overflow-hidden`}
            >
              {p.popular && (
                <div className="absolute top-6 right-[-35px] bg-white text-black text-[10px] font-black uppercase tracking-widest px-10 py-1 rotate-45">
                  Best Value
                </div>
              )}
              <h3 className={`font-display text-4xl uppercase italic mb-8 ${p.popular ? 'text-black' : 'text-white'}`}>{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-10">
                <span className={`text-xs font-bold ${p.popular ? 'text-black/60' : 'text-zinc-500'}`}>₹</span>
                <span className={`text-6xl font-black tracking-tighter ${p.popular ? 'text-black' : 'text-white'}`}>{p.price}</span>
                <span className={`text-xs font-bold ${p.popular ? 'text-black/60' : 'text-zinc-500'}`}>/ {p.period}</span>
              </div>
              <div className="space-y-5 mb-12 flex-grow">
                {p.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-4 h-4 ${p.popular ? 'text-black' : 'text-brand'}`} />
                    <span className={`text-sm font-bold uppercase tracking-widest ${p.popular ? 'text-black/80' : 'text-zinc-400'}`}>{f}</span>
                  </div>
                ))}
              </div>
              <a 
                href="https://wa.me/yournumber" 
                className={`w-full py-5 rounded-sm font-black text-center transition-all hover:scale-[1.02] active:scale-100 uppercase tracking-widest ${p.popular ? 'bg-black text-white' : 'bg-brand text-black'}`}
              >
                Join The Program
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand/5 bg-grid opacity-30" />
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-zinc-900 border border-white/5 p-16 md:p-32 rounded-sm relative overflow-hidden"
        >
          {/* Decorative Large Icon */}
          <Dumbbell className="absolute -bottom-20 -right-20 w-80 h-80 text-white/5 -rotate-12" />
          
          <h2 className="font-display text-7xl md:text-9xl uppercase italic tracking-tighter leading-[0.8] mb-10">
            Ready To <br /><span className="text-brand">Execute?</span>
          </h2>
          <p className="text-zinc-400 text-xl mb-16 max-w-2xl mx-auto font-medium">
            Stop waiting for the "perfect time". The perfect time is now. Secure your spot and start your transformation today.
          </p>
          <a 
            href="https://wa.me/yournumber" 
            target="_blank" 
            rel="noreferrer" 
            className="inline-flex items-center justify-center gap-4 bg-[#25D366] hover:bg-[#128C7E] text-white px-12 py-6 rounded-sm text-xl font-black transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-green-500/20 w-full sm:w-auto uppercase tracking-widest"
          >
            <MessageCircle className="w-8 h-8" />
            Join On WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-3 mb-8">
              <div className="bg-brand p-2 rounded-sm">
                <Dumbbell className="w-6 h-6 text-black" />
              </div>
              <span className="font-display text-4xl tracking-tight uppercase leading-none">
                Rahul<span className="text-brand">Fitness</span>
              </span>
            </a>
            <p className="text-zinc-500 max-w-sm mb-10 text-lg font-medium leading-relaxed">
              The gold standard in online fitness coaching. We don't just change bodies; we change lives through discipline and science.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-14 h-14 bg-zinc-900 border border-white/5 rounded-sm flex items-center justify-center text-zinc-400 hover:bg-brand hover:text-black transition-all">
                <Instagram className="w-7 h-7" />
              </a>
              <a href="#" className="w-14 h-14 bg-zinc-900 border border-white/5 rounded-sm flex items-center justify-center text-zinc-400 hover:bg-brand hover:text-black transition-all">
                <Youtube className="w-7 h-7" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.3em] text-xs mb-10">Navigation</h4>
            <ul className="space-y-6">
              <li><a href="#transformations" className="text-zinc-500 hover:text-brand transition-colors font-bold uppercase text-xs tracking-widest">Results</a></li>
              <li><a href="#services" className="text-zinc-500 hover:text-brand transition-colors font-bold uppercase text-xs tracking-widest">Programs</a></li>
              <li><a href="#about" className="text-zinc-500 hover:text-brand transition-colors font-bold uppercase text-xs tracking-widest">About Coach</a></li>
              <li><a href="#pricing" className="text-zinc-500 hover:text-brand transition-colors font-bold uppercase text-xs tracking-widest">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-[0.3em] text-xs mb-10">Connect</h4>
            <ul className="space-y-6 text-zinc-500 font-bold uppercase text-xs tracking-widest">
              <li>Email: <span className="text-zinc-300">coach@rahulfitness.com</span></li>
              <li>WhatsApp: <span className="text-zinc-300">+91 98765 43210</span></li>
              <li>Location: <span className="text-zinc-300">Global Online</span></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em]">
          <div>© {new Date().getFullYear()} Rahul Fitness Elite. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans selection:bg-brand selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Transformations />
        <Services />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
