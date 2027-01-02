import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Code, ChevronLeft, ChevronRight, Gem, Globe, Layers, Landmark, MapPin, Server, Database, MessageSquare, Smartphone, PlayCircle, Cpu, Lock, Zap, Linkedin, Shield, Store, Twitter, Mail, ShoppingCart } from 'lucide-react';
import { SpotlightCard } from './Shared';

// --- 1. CYBER SERVICE CARD ---
export const CyberServiceCard = ({ icon: Icon, title, desc, index }) => {
  const stepNumber = String(index + 1).padStart(2, '0');

  return (
    <div className="group relative h-full p-[1px] rounded-2xl bg-gradient-to-b from-white/15 via-white/[0.06] to-white/[0.02] hover:from-red-500/60 hover:via-orange-500/25 hover:to-white/5 shadow-[0_18px_50px_rgba(0,0,0,0.55)] hover:shadow-[0_24px_65px_rgba(220,38,38,0.18)] transition-all duration-300 hover:-translate-y-1.5">
      <div className="relative h-full rounded-[calc(1rem-1px)] p-7 sm:p-8 bg-gradient-to-b from-[#0f0f13]/95 via-[#0a0a0d]/96 to-[#060608]/98 backdrop-blur-2xl flex flex-col overflow-hidden">
        {/* Top gradient hairline accent */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 group-hover:via-red-500/85 to-transparent transition-all duration-500" />
        {/* Subtle hover engineering grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        {/* Soft ambient corner glow on hover */}
        <div className="absolute -top-16 -right-16 w-44 h-44 bg-gradient-to-br from-red-600/20 to-orange-500/12 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Header Row: Icon Badge + Service Index */}
        <div className="relative z-10 flex items-center justify-between gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600/15 to-orange-500/10 border border-red-500/25 flex items-center justify-center text-red-500 group-hover:from-red-600 group-hover:to-orange-600 group-hover:text-white group-hover:border-red-400/50 group-hover:shadow-[0_0_24px_rgba(220,38,38,0.55)] transition-all duration-300">
            <Icon size={22} strokeWidth={1.75} />
          </div>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500 group-hover:text-red-400 bg-white/[0.03] border border-white/[0.08] group-hover:border-red-500/35 px-3 py-1 rounded-full transition-colors">
            SYS_{stepNumber}
          </span>
        </div>

        {/* Title & High-Contrast Description */}
        <h3 className="relative z-10 text-xl sm:text-[1.35rem] font-black tracking-tight text-white group-hover:text-red-50 transition-colors mb-3 leading-snug">
          {title}
        </h3>
        <p className="relative z-10 text-sm sm:text-[15px] text-[#A1A1AA] group-hover:text-[#D1D5DB] leading-relaxed mb-7 flex-1 transition-colors">
          {desc}
        </p>

        {/* Bottom Interactive Cue */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/[0.07] group-hover:border-red-500/25 pt-4 mt-auto transition-colors">
          <span className="text-xs font-mono uppercase tracking-[0.16em] text-gray-400 group-hover:text-red-400 font-semibold transition-colors">
            Explore Architecture
          </span>
          <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 group-hover:bg-gradient-to-br group-hover:from-red-600 group-hover:to-orange-600 group-hover:border-red-400/50 text-gray-400 group-hover:text-white flex items-center justify-center group-hover:shadow-[0_0_18px_rgba(220,38,38,0.45)] transition-all duration-300">
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 2. 3D CAROUSEL (RESIZED & COMPACT VERSION) ---
export const ThreeDCarousel = ({ navigateTo }) => {
  const [active, setActive] = useState(2);
  const [isPaused, setIsPaused] = useState(false); // Controls Auto-play

  const cards = [
    {
      id: 1,
      project_id: "e-buy",
      title: "E-BUY",
      category: "E-Commerce",
      icon: ShoppingCart,
      tech: ["PHP", "JavaScript", "MySQL", "Bootstrap"],
      img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
      desc: "A responsive e-commerce platform for electronic goods featuring dynamic cart management and secure checkout."
    },
    {
      id: 2,
      project_id: "chatme",
      title: "ChatMe",
      category: "Messaging App",
      icon: MessageSquare,
      tech: ["React Native", "TypeScript", "Java", "WebSockets", "MySQL"],
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      desc: "Cross-platform messaging application featuring real-time seamless communication and instant replies."
    },
    {
      id: 3,
      project_id: "smart-auto-bot",
      title: "Smart Auto-Bot",
      category: "IoT & Hardware",
      icon: Cpu,
      tech: ["Arduino", "C", "C++", "Java"],
      img: "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&q=80&w=800",
      desc: "Obstacle-avoiding smart robotic car with a dedicated Java-based desktop control interface via Bluetooth."
    },
    {
      id: 4,
      project_id: "airnet",
      title: "AIRNET",
      category: "Entertainment",
      icon: PlayCircle,
      tech: ["Java", "HTML/CSS", "Bootstrap", "JavaScript", "MySQL"],
      img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
      desc: "A comprehensive Java-based web platform for creators to sell, and users to purchase and stream Movies & TV Shows."
    },
    {
      id: 5,
      project_id: "mega-market-pos",
      title: "Mega Market POS",
      category: "Retail System",
      icon: Store,
      tech: ["Java", "Java Swing", "MySQL", "JasperReports", "JFreeChart"],
      img: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=800",
      desc: "Comprehensive Java desktop POS system for seamless billing, multi-payment processing, and real-time inventory management."
    },
    {
      id: 6,
      project_id: "nexway",
      title: "NexWay",
      category: "Ride-Hailing App",
      icon: MapPin,
      tech: ["Java", "Spring Boot", "Firebase", "Google Maps API"],
      img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800",
      desc: "On-demand Android ride-hailing platform featuring real-time GPS tracking, connecting passengers and drivers seamlessly."
    },
    {
      id: 7,
      project_id: "cbc-banking-system",
      title: "CBC Banking System",
      category: "Enterprise Banking",
      icon: Landmark,
      tech: ["Java", "Java Swing", "MySQL", "JasperReports", "JFreeChart"],
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      desc: "An end-to-end Java desktop banking solution managing all core branch operations, featuring integrated biometric fingerprint attendance and dynamic reporting."
    },
    {
      id: 8,
      project_id: "pinkie",
      title: "Pinkie",
      category: "E-Commerce",
      icon: Gem,
      tech: ["Java", "Hibernate", "MySQL", "Bootstrap", "JavaScript"],
      img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
      desc: "Elegant Java-based e-commerce web application for purchasing premium jewelry, featuring a seamless shopping experience and secure checkout."
    }
  ];

  const handleNext = () => setActive((prev) => (prev + 1) % cards.length);
  const handlePrev = () => setActive((prev) => (prev - 1 + cards.length) % cards.length);

  // --- AUTO PLAY (4 Seconds) ---
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % cards.length);
    }, 3900); // 3.9 Seconds
    return () => clearInterval(interval);
  }, [isPaused, cards.length]);

  const getCardStyles = (index) => {
    const diff = (index - active + cards.length) % cards.length;
    let dist = diff;
    if (diff > Math.floor(cards.length / 2)) dist = diff - cards.length;

    const isActive = dist === 0;

    // Spacing
    const xOffset = dist * 160;

    const scale = isActive ? 1.05 : 1 - Math.abs(dist) * 0.15;

    // Opacity logic to show 3 cards deep
    const opacity = isActive ? 1 : 1 - Math.abs(dist) * 0.2;

    const zIndex = 10 - Math.abs(dist);
    const rotateY = dist * -20;

    return {
      x: xOffset,
      scale,
      opacity: Math.abs(dist) > 3 ? 0 : opacity,
      zIndex,
      rotateY,
      filter: isActive ? 'blur(0px) brightness(1.1)' : 'blur(4px) brightness(0.6)',
      pointerEvents: isActive ? 'auto' : 'none',
      isActive
    };
  };

  return (
    <div className="relative h-[650px] w-full flex items-center justify-center perspective-1000 overflow-hidden">

      {/* DYNAMIC BACKGROUND PULSE */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,_rgba(249,115,22,0.18)_0%,_rgba(220,38,38,0.14)_48%,_transparent_75%)] blur-[120px] rounded-full pointer-events-none"
      />

      <div className="relative w-full max-w-7xl h-full flex items-center justify-center mb-12">
        {cards.map((card, index) => {
          const { isActive, ...styles } = getCardStyles(index);
          const CardIcon = card.icon;

          return (
            <motion.div
              key={card.id}
              initial={styles}
              animate={{
                ...styles,
                // FLOATING EFFECT
                y: isActive ? [0, -10, 0] : 0,
              }}
              transition={{
                // Switching physics (Fast & Smooth)
                type: "spring", stiffness: 350, damping: 30, mass: 0.8,
                // Floating loop override
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}

              onMouseEnter={() => isActive && setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}

              className={`absolute w-[300px] md:w-[380px] h-[400px] bg-[#0a0a0d] rounded-3xl overflow-hidden flex flex-col group border transition-[border-color,box-shadow] duration-300 ${isActive
                  ? 'border-red-500/45 hover:border-orange-500/65 shadow-[0_22px_60px_rgba(220,38,38,0.20),0_0_24px_rgba(249,115,22,0.12)] hover:shadow-[0_28px_75px_rgba(220,38,38,0.28),0_0_32px_rgba(249,115,22,0.22)]'
                  : 'border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.65)]'
                }`}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Top subtle gradient hairline matching upgraded dark-glass cards */}
              <div
                className={`absolute top-0 left-0 right-0 h-[1px] z-30 pointer-events-none transition-opacity duration-500 ${isActive
                    ? 'bg-gradient-to-r from-transparent via-orange-400/75 to-transparent opacity-80 group-hover:opacity-100'
                    : 'bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60'
                  }`}
              />

              {/* Background Image: Grayscale when inactive, Color when active */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${isActive ? 'grayscale-0' : 'grayscale'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#0a0a0d]/88 to-black/25"></div>
                {/* Soft inner ambient glow on hover */}
                <div className="absolute -top-20 -right-20 w-52 h-52 bg-[radial-gradient(circle_at_center,_rgba(249,115,22,0.22)_0%,_rgba(220,38,38,0.12)_50%,_transparent_75%)] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* PROGRESS BAR */}
              {isActive && !isPaused && (
                <motion.div
                  className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-red-600 via-orange-500 to-red-500 z-50 shadow-[0_0_12px_rgba(249,115,22,0.75)]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 4, ease: "linear" }}
                  key={active}
                />
              )}

              {/* Content */}
              <div className="relative z-10 p-6 flex flex-col h-full">

                {/* Top Badge Row */}
                <div className="flex justify-between items-start mb-2">
                  {/* ICON BADGE */}
                  <div className="w-10 h-10 backdrop-blur-xl rounded-lg flex items-center justify-center z-20 bg-[radial-gradient(circle_at_center,_rgba(249,115,22,0.32)_0%,_rgba(220,38,38,0.22)_60%,_rgba(127,29,29,0.26)_100%)] border border-orange-500/35 group-hover:border-orange-400/60 shadow-[0_0_18px_rgba(239,68,68,0.24)] group-hover:shadow-[0_0_24px_rgba(249,115,22,0.45)] transition-all duration-300">
                    <CardIcon size={20} className="text-white drop-shadow-md" />
                  </div>

                  {/* CATEGORY BADGE */}
                  <div className="px-3 py-1 rounded-md z-20 backdrop-blur-md bg-[#09090c]/80 border border-red-500/45 group-hover:border-orange-400/60 shadow-[0_0_14px_rgba(239,68,68,0.18)] transition-colors duration-300">
                    {/* Animated Text: Warm Orange-Red Color Pulse */}
                    <motion.span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider block"
                      animate={isActive ? {
                        color: ["#fb923c", "#f87171", "#fb923c"],
                      } : { color: "#f87171" }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {card.category}
                    </motion.span>
                  </div>
                </div>

                {/* Bottom Details with STAGGERED ENTRANCE ANIMATION */}
                <div className="mt-auto">
                  {/* Animate Title */}
                  <motion.h3
                    className="text-3xl font-black text-white mb-3 leading-tight"
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                  >
                    {card.title}
                  </motion.h3>

                  {/* Animate Tags */}
                  <motion.div
                    className="flex flex-wrap gap-2 mb-4"
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    {card.tech.map((tech, i) => (
                      <span key={i} className="text-[10px] px-2.5 py-1 bg-white/[0.04] border border-white/10 rounded-md text-gray-200 font-mono hover:bg-red-500/15 hover:border-orange-500/40 hover:text-white transition-colors">
                        {tech}
                      </span>
                    ))}
                  </motion.div>

                  {/* Animate Description */}
                  <motion.p
                    className="text-[#D1D5DB] text-sm leading-relaxed mb-6 line-clamp-2"
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                  >
                    {card.desc}
                  </motion.p>

                  {/* Animate Action Button matching Project Pricing DEPLOY NOW gradient */}
                  <motion.button onClick={() => navigateTo(`project-${card.project_id}`)}
                    className="group/btn relative w-full py-3 bg-gradient-to-r from-red-600 via-red-600 to-orange-600 hover:from-red-500 hover:via-red-600 hover:to-orange-500 text-white text-xs font-bold rounded-xl overflow-hidden shadow-[0_10px_35px_rgba(220,38,38,0.4)] hover:shadow-[0_16px_45px_rgba(220,38,38,0.6)] ring-1 ring-red-400/35 transition-all duration-300 active:scale-[0.98]"
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      EXPLORE PROJECT
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                    </span>
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full ease-in-out pointer-events-none"></div>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Buttons with Matching Radial Hover Glow */}
      <div
        className="absolute bottom-12 flex gap-6 z-30"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button
          onClick={handlePrev}
          aria-label="Previous project"
          className="group relative overflow-hidden p-4 rounded-full bg-[#0a0a0d]/80 border border-white/15 hover:border-orange-400/70 text-gray-200 hover:text-white backdrop-blur-xl transition-all duration-300 active:scale-95 shadow-[0_12px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_0_28px_rgba(239,68,68,0.5)]"
        >
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_#f97316_0%,_#ef4444_55%,_#b91c1c_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <ChevronLeft size={24} className="relative z-10 group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <button
          onClick={handleNext}
          aria-label="Next project"
          className="group relative overflow-hidden p-4 rounded-full bg-[#0a0a0d]/80 border border-white/15 hover:border-orange-400/70 text-gray-200 hover:text-white backdrop-blur-xl transition-all duration-300 active:scale-95 shadow-[0_12px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_0_28px_rgba(239,68,68,0.5)]"
        >
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_#f97316_0%,_#ef4444_55%,_#b91c1c_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <ChevronRight size={24} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};

// --- 3. INFINITE LOGOS ---
export const InfiniteLogos = () => (
  <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
    <motion.div animate={{ x: [0, -1000] }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
      {[...Array(2)].map((_, i) => (
        <ul key={i} className="flex items-center justify-center md:justify-start [&_li]:mx-12 [&_li]:text-gray-500 font-bold text-2xl">
          <li className="flex items-center gap-2"><Globe /> REACT</li>
          <li className="flex items-center gap-2"><Server /> AWS CLOUD</li>
          <li className="flex items-center gap-2"><Database /> MONGODB</li>
          <li className="flex items-center gap-2"><Smartphone /> FLUTTER</li>
          <li className="flex items-center gap-2"><Cpu /> AI/ML</li>
          <li className="flex items-center gap-2"><Lock /> CYBERSEC</li>
          <li className="flex items-center gap-2"><Zap /> NEXT.JS</li>
        </ul>
      ))}
    </motion.div>
  </div>
);

// --- 4. PROCESS STEP ---
export const ProcessStep = ({ number, title, desc }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  return (
    <div ref={ref} className="relative pl-12 pb-12 border-l border-white/10 last:border-0">
      <motion.div initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : { scale: 0 }} transition={{ duration: 0.5 }} className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
      <motion.div initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }} transition={{ delay: 0.2, duration: 0.5 }}>
        <span className="text-red-500 font-mono text-sm mb-2 block">STEP 0{number}</span>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400">{desc}</p>
      </motion.div>
    </div>
  );
};

// --- 5. TEAM MEMBER ---
export const TeamMember = ({ name, role, img }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-20% 0px -20% 0px", once: false });
  return (
    <div ref={ref} className="group relative bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden hover:border-red-600/50 transition-colors duration-500">
      <div className="h-[350px] w-full overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 z-10" />
        <img src={img} alt={name} className={`w-full h-full object-cover transition-all duration-700 ${isInView ? 'grayscale-0 scale-110' : 'grayscale scale-100'} md:grayscale md:scale-100 md:group-hover:grayscale-0 md:group-hover:scale-110`} />
      </div>
      <div className={`absolute bottom-0 left-0 w-full p-6 z-20 transition-transform duration-500 ${isInView ? 'translate-y-0' : 'translate-y-4'} md:translate-y-4 md:group-hover:translate-y-0`}>
        <h3 className="text-2xl font-bold text-white mb-1">{name}</h3>
        <p className="text-red-500 font-mono text-sm tracking-widest uppercase mb-4">{role}</p>
        <div className={`flex gap-4 transition-opacity duration-500 delay-100 ${isInView ? 'opacity-100' : 'opacity-0'} md:opacity-0 md:group-hover:opacity-100`}>
          <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-red-600 hover:text-white transition-colors"><Linkedin size={18} /></a>
          <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-red-600 hover:text-white transition-colors"><Twitter size={18} /></a>
          <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-red-600 hover:text-white transition-colors"><Mail size={18} /></a>
        </div>
      </div>
    </div>
  )
}

// --- 6. ANIMATED COUNTER ---
export const Counter = ({
  from = 0,
  to,
  suffix = "+",
  label,
  subtitle,
  index = 0
}) => {
  const cardRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(from);
  const isInView = useInView(cardRef, { once: true, amount: 0.05 });

  useEffect(() => {
    if (!isInView) return;

    let animationFrameId = null;
    let startTime = null;
    const duration = 1500;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Smooth ease-out cubic so both small (1, 4) and large (24, 99) targets land accurately
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(from + (to - from) * eased));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(to);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [from, to, isInView]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
      className="group relative flex flex-col items-center justify-center text-center px-4 py-6 sm:px-6 sm:py-7 rounded-2xl bg-gradient-to-b from-neutral-900/80 via-[#0a0a0c]/90 to-[#060608]/95 backdrop-blur-xl border border-white/10 hover:border-red-500/45 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(220,38,38,0.18)] overflow-hidden"
    >
      {/* Top gradient hairline accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 group-hover:via-red-500/80 to-transparent transition-all duration-500" />
      {/* Subtle ambient glow on hover */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-36 h-24 bg-gradient-to-r from-red-600/20 to-orange-500/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Subtle corner index */}
      <span className="absolute top-3 right-3.5 font-mono text-[10px] tracking-widest text-gray-600/80 group-hover:text-red-400/80 transition-colors select-none">
        0{index + 1}
      </span>

      {/* Primary KPI numeral */}
      <div className="relative z-10 text-4xl sm:text-5xl font-black tracking-tight text-white mb-3 flex items-baseline justify-center tabular-nums leading-none">
        <span>{displayValue}</span>
        {suffix && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 ml-0.5">
            {suffix}
          </span>
        )}
      </div>

      {/* Centered hairline divider */}
      <div className="relative z-10 w-12 h-[1px] bg-gradient-to-r from-transparent via-white/25 group-hover:w-16 group-hover:via-red-500/80 to-transparent mb-3 transition-all duration-300" />

      {/* High-contrast centered label & sub-label */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="text-[#F3F4F6] group-hover:text-white text-xs sm:text-sm uppercase tracking-[0.18em] font-mono font-bold leading-snug transition-colors">
          {label}
        </div>
        {subtitle && (
          <div className="text-[#A1A1AA] group-hover:text-gray-300 text-xs sm:text-[13px] font-sans mt-1 leading-snug transition-colors">
            {subtitle}
          </div>
        )}
      </div>
    </motion.div>
  );
};

// --- 7. PRICING CARD ---
export const PricingCard = ({ title, price, features, recommended = false }) => {
  return (
    <SpotlightCard className={`p-8 flex flex-col h-full ${recommended ? 'border-red-600 shadow-[0_0_30px_rgba(220,38,38,0.2)]' : ''}`}>
      <div className="relative z-10 flex flex-col h-full">
        {recommended && <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">RECOMMENDED</span>}
        <h3 className="text-xl font-bold text-gray-400 mb-2">{title}</h3>
        <div className="flex items-baseline gap-1 mb-6"><span className="text-4xl font-black text-white">${price}</span><span className="text-gray-500">/project</span></div>
        <ul className="space-y-4 mb-8 flex-1">{features.map((feat, i) => (<li key={i} className="flex items-center gap-3 text-gray-300 text-sm"><div className="w-5 h-5 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 flex-shrink-0"><Check size={12} /></div>{feat}</li>))}</ul>
        <button className={`w-full py-3 rounded-xl font-bold transition-all ${recommended ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}>Choose Plan</button>
      </div>
    </SpotlightCard>
  )
}

// --- LOADING SCREEN COMPONENT ---
export const LoadingScreen = ({
  title = "CALLISTO",
  subtitle = "SYSTEM INITIALIZING..."
}) => {
  return (
    <div className="fixed inset-0 bg-black z-[999] flex items-center justify-center flex-col text-center cursor-none">
      <div className="relative flex items-center justify-center mb-6 w-28 h-28 group flex-shrink-0">
        <div className="absolute inset-0 rounded-full border-[3px] border-red-600/30 border-t-red-500 animate-[spin_4s_linear_infinite]"></div>

        <div className="absolute inset-2 rounded-full border-[3px] border-red-600/20 border-b-red-500 animate-[spin_3s_linear_infinite_reverse]"></div>

        <div className="relative w-16 h-16 bg-black rounded-full border border-red-500/50 shadow-[0_0_15px_rgba(220,38,38,0.5)] overflow-hidden flex items-center justify-center">
          <img src="/logo.png" alt="Callisto Logo" className="w-full h-full object-cover opacity-90 animate-pulse" />
        </div>
      </div>

      <h2 className="text-white font-black text-2xl tracking-widest uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
        {title}
      </h2>
      <p className="text-red-500 font-mono text-xs mt-3 tracking-[0.2em] animate-pulse bg-red-900/20 px-4 py-1.5 rounded-full border border-red-500/30">
        {subtitle}
      </p>
    </div>
  );
};