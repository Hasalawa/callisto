import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion, useMotionValueEvent, useInView } from 'framer-motion';
import { ArrowUpRight, Shield, Globe, Database, Smartphone, Cpu, Send, MapPin, Phone, Mail, Terminal, Wifi, User, Building2, ChevronDown, ShieldCheck, CheckCircle2, AlertCircle, Loader2, MessageSquare, Lock, Compass, Palette, Code, Rocket, Check, Sparkles } from 'lucide-react';
import { ParticleBackground, RevealOnScroll, HackerText, HeroGraphic, AccordionItem } from '../components/Shared';
import { CyberServiceCard, ThreeDCarousel, InfiniteLogos, ProcessStep, TeamMember, Counter, PricingCard } from '../components/PageComponents';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TeamMemberCard from '../components/TeamMemberCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Pagination, Autoplay } from 'swiper/modules';

import kehanImg from '../assets/team/kehan.jpg';
import tharindraImg from '../assets/team/tharindra.jpg';
import sahanImg from '../assets/team/sahan.jpg';
import thusharaImg from '../assets/team/thushara.jpg';
import prasannaImg from '../assets/team/prasanna.jpg';
import krishanImg from '../assets/team/krishan.jpg';
import { pricingPlans } from '../data/pricing';
import { homeCoreServices } from '../data/services';
import { validateNewsletterEmail } from '../utils/emailValidation';

// --- INDIVIDUAL SCROLL-REVEAL STEP ROW (MIRRORS CORE SERVICES RevealOnScroll PATTERN) ---
const TimelineStepRow = ({ step, isLast, isNodeActive, prefersReducedMotion, setNodeRef }) => {
    const rowRef = useRef(null);
    const isInView = useInView(rowRef, { once: false, margin: '-10%' });
    const StepIcon = step.icon;
    const isVisible = prefersReducedMotion || isInView;

    return (
        <div ref={rowRef} className="relative group">
            {/* Static layout anchor at node resting position so timeline rail height/thresholds stay unaffected by reveal transforms */}
            <div
                ref={setNodeRef}
                aria-hidden="true"
                className="absolute left-0 top-8 sm:top-10 mt-0.5 w-12 h-12 sm:w-14 sm:h-14 pointer-events-none"
            />

            <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 50, scale: 0.95 }}
                animate={
                    isVisible
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 50, scale: 0.95 }
                }
                transition={
                    prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.6, ease: 'easeOut' }
                }
                className="relative will-change-transform"
            >
                {/* Soft borderless ambient hover wash */}
                <div className="absolute inset-y-1 -inset-x-3 sm:-inset-x-6 rounded-2xl bg-gradient-to-r from-red-600/[0.08] via-orange-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10 flex items-start gap-5 sm:gap-8 py-8 sm:py-10">
                    {/* Circular Step Node (muted until reached, illuminated when active) */}
                    <div className="relative shrink-0 mt-0.5">
                        <div
                            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 ${isNodeActive
                                ? 'bg-gradient-to-br from-[#1b0808] via-[#120709] to-[#09090c] border border-red-500/80 shadow-[0_0_28px_rgba(220,38,38,0.5)] group-hover:border-orange-400 group-hover:from-red-600 group-hover:to-orange-600 group-hover:shadow-[0_0_38px_rgba(220,38,38,0.65)]'
                                : 'bg-[#09090c] border border-white/15 shadow-none group-hover:border-red-500/60 group-hover:shadow-[0_0_24px_rgba(220,38,38,0.3)]'
                                }`}
                        >
                            <span
                                className={`font-mono text-sm sm:text-base font-black tracking-wider transition-colors duration-300 ${isNodeActive
                                    ? 'text-white drop-shadow-[0_0_10px_rgba(239,68,68,0.75)]'
                                    : 'text-gray-500 group-hover:text-red-400'
                                    }`}
                            >
                                {step.number}
                            </span>
                        </div>
                    </div>

                    {/* Open Editorial Step Content */}
                    <div className="flex-1 min-w-0 pt-0.5">
                        {/* Inline Metadata Row: Icon + Phase Tag + Outcome Pill */}
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <span
                                className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] uppercase font-semibold transition-colors duration-300 ${isNodeActive
                                    ? 'text-red-400 group-hover:text-orange-400'
                                    : 'text-gray-400 group-hover:text-red-400'
                                    }`}
                            >
                                <StepIcon
                                    size={15}
                                    strokeWidth={2}
                                    className={`transition-colors duration-300 ${isNodeActive
                                        ? 'text-red-500 group-hover:text-orange-400'
                                        : 'text-gray-500 group-hover:text-red-500'
                                        }`}
                                />
                                PHASE {step.number}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:inline-block" />
                            <span
                                className={`inline-flex items-center gap-1.5 text-[11px] font-mono bg-white/[0.04] border px-3 py-1 rounded-full transition-colors duration-300 ${isNodeActive
                                    ? 'text-gray-200 border-red-500/25 group-hover:border-red-500/45 group-hover:text-white'
                                    : 'text-gray-300 border-white/10 group-hover:border-red-500/35 group-hover:text-white'
                                    }`}
                            >
                                <span
                                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${isNodeActive
                                        ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)] group-hover:bg-orange-400'
                                        : 'bg-white/30 group-hover:bg-red-500'
                                        }`}
                                />
                                {step.tag}
                            </span>
                        </div>

                        {/* Large, Crisp Step Title */}
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white group-hover:text-red-50 group-hover:translate-x-1 transition-all duration-300 leading-tight mb-3">
                            {step.title}
                        </h3>

                        {/* Spacious, High-Contrast Description */}
                        <p className="text-base sm:text-lg text-[#D1D5DB] group-hover:text-white/95 leading-relaxed max-w-2xl transition-colors">
                            {step.desc}
                        </p>
                    </div>
                </div>

                {/* Ultra-subtle horizontal gradient divider between steps */}
                {!isLast && (
                    <div
                        className={`ml-[4.25rem] sm:ml-[5.5rem] h-[1px] bg-gradient-to-r transition-all duration-500 ${isNodeActive
                            ? 'from-red-500/30 via-white/[0.08] to-transparent group-hover:from-red-500/50 group-hover:via-orange-500/20'
                            : 'from-white/15 via-white/[0.06] to-transparent group-hover:from-red-500/40 group-hover:via-orange-500/15'
                            }`}
                    />
                )}
            </motion.div>
        </div>
    );
};

// --- SCROLL-DRIVEN VERTICAL TIMELINE FOR "HOW WE WORK" ---
const HowWeWorkTimeline = ({ steps }) => {
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef(null);
    const trackRef = useRef(null);
    const nodeRefs = useRef([]);

    const [trackMetrics, setTrackMetrics] = useState({
        top: 58,
        height: 640,
        thresholds: [0.02, 0.26, 0.5, 0.74, 0.96],
    });
    const [activeStepCount, setActiveStepCount] = useState(0);

    // Measure exact vertical centers of nodes 01..05 on mount & resize (zero per-frame layout reads)
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return undefined;

        const getCenterYRelativeToContainer = (el) => {
            let offsetY = 0;
            let current = el;
            while (current && current !== container) {
                offsetY += current.offsetTop;
                current = current.offsetParent;
            }
            return offsetY + el.offsetHeight / 2;
        };

        const measure = () => {
            const nodes = nodeRefs.current.slice(0, steps.length).filter(Boolean);
            if (nodes.length < 2) return;

            const centers = nodes.map((el) => getCenterYRelativeToContainer(el));

            const top = centers[0];
            const height = Math.max(1, centers[centers.length - 1] - top);
            const thresholds = centers.map((c, idx) => {
                if (idx === 0) return 0.02;
                if (idx === centers.length - 1) return 0.96;
                return Math.min(0.95, Math.max(0.05, (c - top) / height));
            });

            setTrackMetrics((prev) => {
                if (
                    Math.abs(prev.top - top) < 1 &&
                    Math.abs(prev.height - height) < 1 &&
                    prev.thresholds.length === thresholds.length
                ) {
                    return prev;
                }
                return { top, height, thresholds };
            });
        };

        const rafId = window.requestAnimationFrame(measure);
        const resizeObserver =
            typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
        if (resizeObserver) resizeObserver.observe(container);
        window.addEventListener('resize', measure, { passive: true });

        return () => {
            window.cancelAnimationFrame(rafId);
            if (resizeObserver) resizeObserver.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, [steps.length]);

    // Scroll progress bound directly to the exact span between Node 01 and Node 05
    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ['start 70%', 'end 70%'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 190,
        damping: 32,
        mass: 0.25,
        restDelta: 0.001,
    });

    const tipY = useTransform(smoothProgress, [0, 1], [0, trackMetrics.height]);
    const tipOpacity = useTransform(smoothProgress, [0, 0.03, 0.97, 1], [0, 1, 1, 0.7]);

    // Update illuminated node count only when crossing a step threshold (<= 5 updates total)
    useMotionValueEvent(smoothProgress, 'change', (latest) => {
        if (prefersReducedMotion) return;
        let reached = 0;
        for (let i = 0; i < trackMetrics.thresholds.length; i += 1) {
            if (latest >= trackMetrics.thresholds[i]) {
                reached = i + 1;
            }
        }
        setActiveStepCount((prev) => (prev === reached ? prev : reached));
    });

    const effectiveActiveCount = prefersReducedMotion ? steps.length : activeStepCount;

    return (
        <div ref={containerRef} className="max-w-4xl mx-auto relative">
            {/* Exact Node-01-to-Node-05 Timeline Track & Animated Foreground Fill */}
            <div
                ref={trackRef}
                aria-hidden="true"
                style={{ top: trackMetrics.top, height: trackMetrics.height }}
                className="absolute left-6 sm:left-7 w-6 -translate-x-1/2 pointer-events-none"
            >
                {/* Dim inactive background rail */}
                <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/[0.1] rounded-full" />

                {/* GPU-accelerated glowing foreground progress fill (scaleY) */}
                <motion.div
                    style={{
                        scaleY: prefersReducedMotion ? 1 : smoothProgress,
                        transformOrigin: 'top',
                    }}
                    className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-red-500 via-orange-500 to-red-500 rounded-full will-change-transform"
                />

                {/* Soft ambient glow halo synced with the foreground progress fill */}
                <motion.div
                    style={{
                        scaleY: prefersReducedMotion ? 1 : smoothProgress,
                        transformOrigin: 'top',
                    }}
                    className="absolute left-1/2 top-0 bottom-0 w-2.5 -translate-x-1/2 bg-gradient-to-b from-red-600/45 via-orange-500/35 to-red-500/40 blur-md will-change-transform"
                />

                {/* Subtle glowing leading-edge tip */}
                {!prefersReducedMotion && (
                    <motion.div
                        style={{ y: tipY, opacity: tipOpacity }}
                        className="absolute left-1/2 top-0 -ml-1.5 -mt-1.5 w-3 h-3 rounded-full bg-orange-400 shadow-[0_0_16px_4px_rgba(239,68,68,0.85)] will-change-transform"
                    />
                )}
            </div>

            <div>
                {steps.map((step, idx) => (
                    <TimelineStepRow
                        key={step.number}
                        step={step}
                        isLast={idx === steps.length - 1}
                        isNodeActive={idx < effectiveActiveCount}
                        prefersReducedMotion={prefersReducedMotion}
                        setNodeRef={(el) => {
                            nodeRefs.current[idx] = el;
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

// --- PROGRESSIVE SCROLL-TRIGGERED PRICING TIER CARD ---
const PricingTierCard = ({ plan, index, onSelect }) => {
    const prefersReducedMotion = useReducedMotion();
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: false, margin: '-10%' });
    const isVisible = prefersReducedMotion || isInView;
    const isRecommended = Boolean(plan.recommended);
    const scopeLabel = plan.billingUnit
        ? plan.billingUnit
        : plan.currency
            ? '/ project'
            : 'Tailored scope';

    return (
        <div
            ref={cardRef}
            className={
                isRecommended
                    ? 'flex flex-col h-full lg:z-10'
                    : 'flex flex-col h-full lg:py-5'
            }
        >
            <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 44, scale: 0.96 }}
                animate={
                    isVisible
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 44, scale: 0.96 }
                }
                transition={
                    prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.6,
                            delay: isVisible ? index * 0.12 : 0,
                            ease: [0.22, 1, 0.36, 1],
                        }
                }
                className="flex-1 flex flex-col h-full will-change-transform"
            >
                <div
                    className={
                        isRecommended
                            ? 'group relative flex-1 flex flex-col h-full p-[1px] rounded-[2rem] bg-gradient-to-b from-red-500/80 via-orange-500/35 to-red-900/20 shadow-[0_28px_90px_rgba(220,38,38,0.26)] hover:shadow-[0_36px_105px_rgba(220,38,38,0.38)] transition-all duration-300 lg:scale-[1.04] hover:-translate-y-2'
                            : 'group relative flex-1 flex flex-col h-full p-[1px] rounded-[2rem] bg-gradient-to-b from-white/15 via-white/[0.06] to-white/[0.03] hover:from-red-500/50 hover:via-orange-500/20 hover:to-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:shadow-[0_26px_75px_rgba(220,38,38,0.16)] transition-all duration-300 hover:-translate-y-1.5'
                    }
                >
                    <div
                        className={
                            isRecommended
                                ? 'flex-1 flex flex-col h-full rounded-[calc(2rem-1px)] p-7 sm:p-8 lg:px-9 lg:py-10 bg-gradient-to-b from-[#1a0808]/95 via-[#0e090a]/96 to-[#070709]/98 backdrop-blur-2xl relative overflow-hidden'
                                : 'flex-1 flex flex-col h-full rounded-[calc(2rem-1px)] p-7 sm:p-8 lg:p-9 bg-gradient-to-b from-[#0e0e12]/95 via-[#09090c]/96 to-[#060608]/98 backdrop-blur-2xl relative overflow-hidden'
                        }
                    >
                        {/* Top Accent Hairline */}
                        <div
                            className={
                                isRecommended
                                    ? 'absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-400 to-transparent'
                                    : 'absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 group-hover:via-red-500/80 to-transparent transition-all duration-500'
                            }
                        />

                        {/* Soft Ambient Top/Corner Glow */}
                        <div
                            className={
                                isRecommended
                                    ? 'absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-red-600/25 to-orange-500/15 rounded-full blur-[90px] pointer-events-none'
                                    : 'absolute -top-24 -right-24 w-56 h-56 bg-gradient-to-br from-red-600/15 to-orange-500/10 rounded-full blur-[90px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'
                            }
                        />

                        {/* Tier Header & Prominent Recommended Badge */}
                        <div className="relative z-10 flex items-start justify-between gap-3 mb-6">
                            <div>
                                <span
                                    className={
                                        isRecommended
                                            ? 'font-mono text-[10px] uppercase tracking-[0.22em] text-red-400 font-semibold block mb-1.5'
                                            : 'font-mono text-[10px] uppercase tracking-[0.22em] text-gray-500 group-hover:text-red-400/80 transition-colors block mb-1.5'
                                    }
                                >
                                    TIER 0{index + 1}
                                </span>
                                <h3 className="text-2xl font-black text-white tracking-tight">
                                    {plan.title}
                                </h3>
                            </div>

                            {plan.badge && (
                                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-600 via-red-500 to-orange-500 border border-red-300/50 text-[11px] sm:text-xs font-mono font-extrabold text-white uppercase tracking-[0.18em] shadow-[0_0_28px_rgba(239,68,68,0.6)] shrink-0">
                                    <Sparkles size={13} className="shrink-0" />
                                    {plan.badge}
                                </span>
                            )}
                        </div>

                        {/* Price & Billing Scope */}
                        <div className="relative z-10 flex items-baseline flex-wrap gap-x-2 gap-y-1 mb-5">
                            <div className="flex items-baseline tabular-nums">
                                {plan.currency && (
                                    <span
                                        className={
                                            isRecommended
                                                ? 'text-2xl font-mono font-bold text-red-400 mr-1'
                                                : 'text-2xl font-mono font-bold text-gray-400 mr-1'
                                        }
                                    >
                                        {plan.currency}
                                    </span>
                                )}
                                <span
                                    className={
                                        isRecommended
                                            ? 'text-5xl sm:text-[3.5rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-red-50 to-orange-200 tracking-tight leading-none'
                                            : 'text-5xl sm:text-[3.25rem] font-black text-white tracking-tight leading-none'
                                    }
                                >
                                    {plan.price}
                                </span>
                            </div>
                            <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                                {scopeLabel}
                            </span>
                        </div>

                        {/* Plan Description */}
                        <p
                            className={`relative z-10 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed pb-7 mb-7 border-b ${isRecommended ? 'border-red-500/20' : 'border-white/[0.08]'
                                }`}
                        >
                            {plan.description}
                        </p>

                        {/* Features List */}
                        <div className="relative z-10 flex-1 flex flex-col mb-8">
                            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-gray-500 mb-4">
                                Included Deliverables
                            </span>
                            <ul className="space-y-3.5">
                                {(plan.features || []).map((feature, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-snug"
                                    >
                                        <span
                                            className={
                                                isRecommended
                                                    ? 'mt-0.5 w-5 h-5 rounded-md bg-gradient-to-br from-red-600/30 to-orange-500/20 border border-red-500/50 text-red-400 flex items-center justify-center shrink-0'
                                                    : 'mt-0.5 w-5 h-5 rounded-md bg-white/[0.04] border border-white/15 group-hover:border-red-500/35 text-red-400/90 flex items-center justify-center shrink-0 transition-colors'
                                            }
                                        >
                                            <Check size={12} strokeWidth={2.75} />
                                        </span>
                                        <span
                                            className={
                                                isRecommended
                                                    ? 'text-gray-100 font-medium'
                                                    : 'text-gray-300 group-hover:text-gray-100 transition-colors'
                                            }
                                        >
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Bottom-Anchored Primary CTA */}
                        <div className="relative z-10 mt-auto pt-2">
                            <button
                                type="button"
                                onClick={() => onSelect(plan.cta?.target || plan.title)}
                                className={
                                    isRecommended
                                        ? 'w-full group/btn relative py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-orange-600 hover:from-red-500 hover:via-red-600 hover:to-orange-500 text-white font-black text-xs sm:text-sm tracking-[0.18em] uppercase shadow-[0_10px_35px_rgba(220,38,38,0.4)] hover:shadow-[0_16px_45px_rgba(220,38,38,0.6)] ring-1 ring-red-400/35 transition-all duration-300 overflow-hidden active:scale-[0.98]'
                                        : 'w-full group/btn relative py-4 px-6 rounded-xl bg-white/[0.03] hover:bg-red-600/15 border border-white/15 hover:border-red-500/60 text-white font-bold text-xs sm:text-sm tracking-[0.18em] uppercase hover:shadow-[0_0_30px_rgba(220,38,38,0.2)] transition-all duration-300 overflow-hidden active:scale-[0.98]'
                                }
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {plan.cta?.label}
                                    <ArrowUpRight
                                        size={16}
                                        className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                    />
                                </span>
                                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full ease-in-out pointer-events-none" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const Home = ({ navigateTo, setIsHovering = () => { } }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = ['Services', 'Process', 'Projects', 'Pricing', 'Team', 'Contact'];

    // Services Data (all 9 Core Services rendered in a 3x3 desktop grid)
    const services = homeCoreServices;

    // Workflow Steps for How We Work section
    const processSteps = [
        {
            number: '01',
            icon: Compass,
            title: 'Discovery & Strategy',
            desc: 'We analyze your business goals and technical requirements to create a solid roadmap.',
            tag: 'Architecture & Scope',
        },
        {
            number: '02',
            icon: Palette,
            title: 'UI/UX Design',
            desc: 'Creating wireframes and prototypes to visualize the end product before coding.',
            tag: 'Prototypes & Systems',
        },
        {
            number: '03',
            icon: Code,
            title: 'Agile Development',
            desc: 'Building your software in sprints with regular updates and feedback loops.',
            tag: 'Iterative Sprints',
        },
        {
            number: '04',
            icon: ShieldCheck,
            title: 'Testing & Security',
            desc: 'Rigorous QA testing and security audits to ensure a bug-free launch.',
            tag: 'QA & VAPT Audits',
        },
        {
            number: '05',
            icon: Rocket,
            title: 'Deployment & Support',
            desc: 'Launching your product and providing 24/7 maintenance support.',
            tag: 'CI/CD & 24/7 SLA',
        },
    ];

    // Contact Form States (Update this part)
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        service: '',
        message: ''
    });
    const [status, setStatus] = useState(''); // 'loading', 'success', 'error'
    const [errorMessage, setErrorMessage] = useState('');
    const [showConfirm, setShowConfirm] = useState(false); // New state for confirmation box

    // Callisto Services List
    const servicesList = [
        "Custom Software Development",
        "Web Application Development",
        "Mobile App Development (iOS & Android)",
        "UI/UX Design & Prototyping",
        "E-Commerce Solutions",
        "Cloud Architecture & DevOps",
        "QA & Test Automation",
        "Enterprise ERP/CRM Systems",
        "Software Maintenance & Support"
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // 1. Check for required fields (company is optional)
        if (!formData.name.trim() || !formData.email.trim() || !formData.service.trim() || !formData.message.trim()) {
            setStatus('error');
            setErrorMessage('Please fill in all required fields.');
            return;
        }

        // 2. Strict email format & common domain typo validation
        const emailValidation = validateNewsletterEmail(formData.email);
        if (!emailValidation.valid) {
            setStatus('error');
            setErrorMessage(emailValidation.message);
            return;
        }

        // 3. Email is valid, show confirmation box
        setErrorMessage('');
        setShowConfirm(true);
    };

    // Send the inquiry after email confirmation
    const confirmAndSend = async () => {
        setShowConfirm(false);
        setStatus('loading');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    email: formData.email.trim().toLowerCase(),
                    source: 'home_contact',
                    service_or_project: formData.service,
                    metadata: {
                        form: 'home_contact_section',
                    },
                })
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', company: '', email: '', service: '', message: '' });
                setTimeout(() => setStatus(''), 5000);
            } else {
                const errData = await response.json().catch(() => null);
                throw new Error(errData?.message || 'Failed to send');
            }
        } catch (err) {
            setStatus('error');
            setErrorMessage(err?.message && err.message !== 'Failed to send' ? err.message : 'Failed to send the message. Please try again later.');
        }
    };

    // --- Pricing Plan Alert States ---
    const [showPlanAlert, setShowPlanAlert] = useState(false);
    const [selectedPlanName, setSelectedPlanName] = useState('');

    const handlePlanSelection = (planName) => {
        setSelectedPlanName(planName);
        setShowPlanAlert(true); // Alert එක පෙන්වීම

        // තත්පර 2.5 කට පසුව Contact Section එකට Auto Scroll වීම
        setTimeout(() => {
            setShowPlanAlert(false);
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 2500);
    };

    return (
        <div className="bg-[#050505] text-white font-sans selection:bg-red-600 selection:text-white cursor-none overflow-x-hidden relative">
            <ParticleBackground />

            <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} navLinks={navLinks} setIsHovering={setIsHovering} />

            {/* --- HERO --- */}
            <section className="min-h-screen flex flex-col justify-center px-6 pt-20 relative">
                <div className="absolute top-1/4 right-1/4 text-red-500/30 font-mono text-xs animate-pulse hidden md:block pointer-events-none select-none">/// NETWORK_STATUS: STABLE</div>
                <div className="absolute bottom-1/4 left-1/3 text-red-500/30 font-mono text-xs animate-pulse delay-700 hidden md:block pointer-events-none select-none">[+] ENCRYPTED_CONN: ACTIVE</div>

                <div className="max-w-7xl mx-auto w-full z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="flex-1">
                        <RevealOnScroll>
                            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                <span className="text-xs font-mono text-gray-300">SYSTEM ONLINE</span>
                            </div>
                            <h1 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-white mb-6">
                                <HackerText text="DIGITAL" className="block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
                                    <HackerText text="EVOLUTION." className="" />
                                </span>
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mt-8 border-l-4 border-red-600 pl-6">
                                <strong className="text-white">Callisto Software Solution (Pvt) Ltd</strong> transforms businesses with AI-driven software and military-grade cybersecurity.
                            </p>
                            <button onClick={() => navigateTo('platform')} className="mt-20 md:my-20 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] transition-all flex items-center gap-2 group">
                                EXPLORE PLATFORM <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </RevealOnScroll>
                    </div>
                    <RevealOnScroll delay={0.2}><HeroGraphic /></RevealOnScroll>
                </div>
            </section>

            {/* --- INFINITE LOGOS --- */}
            <div className="py-12 bg-neutral-900 border-y border-white/10 overflow-hidden">
                <InfiniteLogos />
            </div>

            {/* --- STATS --- */}
            <section className="py-12 md:py-16 px-4 sm:px-6 border-b border-white/5 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[180px] bg-red-600/[0.06] rounded-full blur-[110px] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    <Counter index={0} from={0} to={4} suffix="+" label="Projects" subtitle="Enterprise Shipped" />
                    <Counter index={1} from={0} to={1} suffix="+" label="Countries" subtitle="Global Presence" />
                    <Counter index={2} from={0} to={99} suffix="%" label="Satisfaction" subtitle="Client Rating" />
                    <Counter index={3} from={0} to={24} suffix="/7" label="Support" subtitle="Always-On SLA" />
                </div>
            </section>

            {/* --- SERVICES (CLICK FIXED HERE) --- */}
            <section id="services" className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden">
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[680px] h-[340px] bg-red-600/[0.05] rounded-full blur-[140px] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <RevealOnScroll>
                        <div className="mb-14 md:mb-18">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.12)] mb-5">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// System Capabilities
                                </span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-[1.03]">
                                CORE{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                    SERVICES
                                </span>
                            </h2>
                            <p className="text-[#A1A1AA] text-base sm:text-lg mt-4 max-w-2xl leading-relaxed">
                                Nine specialized engineering disciplines built for high-scale performance, cloud resilience, and military-grade security.
                            </p>
                            <div className="mt-6 h-[2px] w-28 bg-gradient-to-r from-red-600 via-orange-500 to-transparent rounded-full" />
                        </div>
                    </RevealOnScroll>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                        {services.map((service, idx) => (
                            <RevealOnScroll key={service.id} delay={(idx % 3) * 0.08}>
                                {/* FIXED: Now passing 'service-' prefix */}
                                <div onClick={() => navigateTo('service-' + service.id)} className="h-full cursor-pointer">
                                    <CyberServiceCard index={idx} icon={service.icon} title={service.title} desc={service.desc} />
                                </div>
                            </RevealOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- PROCESS --- */}
            <section id="process" className="py-20 md:py-28 px-4 sm:px-6 bg-[#070709] border-y border-white/5 relative overflow-hidden">
                {/* Ambient glow & subtle engineering grid */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.16]"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, rgba(220, 38, 38, 0.12) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(220, 38, 38, 0.12) 1px, transparent 1px)
                        `,
                        backgroundSize: '56px 56px',
                        maskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 25%, transparent 100%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 25%, transparent 100%)',
                    }}
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[260px] bg-red-600/[0.07] rounded-full blur-[130px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Unified Next-Level Header */}
                    <RevealOnScroll>
                        <div className="text-center mb-16 md:mb-20">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.12)] mb-5">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// Execution Protocol
                                </span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-[1.03]">
                                HOW WE{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                    WORK
                                </span>
                            </h2>
                            <p className="text-[#A1A1AA] text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
                                Our proven methodology for success—guiding your product from initial architecture to resilient 24/7 production.
                            </p>
                            <div className="mt-6 h-[2px] w-28 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto rounded-full" />
                        </div>
                    </RevealOnScroll>

                    {/* Open Vertical Step-by-Step Timeline */}
                    <HowWeWorkTimeline steps={processSteps} />
                </div>
            </section>

            {/* --- PROJECTS --- */}
            <section id="projects" className="pt-20 md:pt-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <RevealOnScroll>
                        <div className="text-center mb-2 md:mb-3">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.12)] mb-5">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// Deployed Portfolio
                                </span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-[1.03]">
                                FEATURED{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                    WORK
                                </span>
                            </h2>
                            <p className="text-[#A1A1AA] text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
                                Production-grade platforms, mobile apps, and intelligent enterprise systems shipped for forward-thinking organizations.
                            </p>
                            <div className="mt-6 h-[2px] w-28 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto rounded-full" />
                        </div>
                    </RevealOnScroll>
                    <div className="-mt-4 md:-mt-6">
                        <RevealOnScroll delay={0.2}>
                            <ThreeDCarousel navigateTo={navigateTo} />
                        </RevealOnScroll>
                    </div>
                </div>
            </section>

            {/* --- PRICING --- */}
            <section id="pricing" className="py-24 md:py-32 px-4 sm:px-6 bg-[#050505] relative z-10 overflow-hidden border-t border-white/5">
                {/* Ambient background depth glows */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[360px] bg-red-600/[0.07] rounded-full blur-[140px] pointer-events-none" />
                <div className="absolute -bottom-24 right-1/4 w-[420px] h-[260px] bg-orange-600/[0.05] rounded-full blur-[130px] pointer-events-none" />

                {/* --- PLAN SELECTION ALERT --- */}
                <AnimatePresence>
                    {showPlanAlert && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, x: "-50%" }}
                            animate={{ opacity: 1, y: 0, x: "-50%" }}
                            exit={{ opacity: 0, y: -20, x: "-50%" }}
                            className="fixed top-24 left-1/2 z-[100] bg-[#0a0a0d]/95 backdrop-blur-2xl border border-red-500/35 px-6 py-5 rounded-2xl shadow-[0_0_45px_rgba(220,38,38,0.3)] flex items-center gap-4 w-[90%] max-w-md overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                            <div className="w-11 h-11 bg-red-600/15 rounded-xl flex items-center justify-center border border-red-500/35 shrink-0">
                                <Send className="text-red-500" size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm md:text-base tracking-wide">
                                    Great choice: {selectedPlanName} Plan!
                                </h4>
                                <p className="text-gray-400 text-xs font-mono mt-1">
                                    Please tell us about your project below.<br />Redirecting to contact form...
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Unified Next-Level Header */}
                    <RevealOnScroll>
                        <div className="mb-16 md:mb-20 text-center">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.12)] mb-5">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// Strategic Investment
                                </span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-[1.03]">
                                PROJECT{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                    PRICING
                                </span>
                            </h2>
                            <p className="text-[#A1A1AA] text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
                                Transparent pricing architectures engineered for scale. Choose the operational tier that aligns with your mission objectives.
                            </p>
                            <div className="mt-6 h-[2px] w-28 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto rounded-full" />
                        </div>
                    </RevealOnScroll>

                    {/* Pricing Tiers Grid: Elevated Center Business Card + Balanced Side Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-stretch">
                        {pricingPlans.map((plan, index) => (
                            <PricingTierCard
                                key={plan.id}
                                plan={plan}
                                index={index}
                                onSelect={handlePlanSelection}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section
                id="team"
                className="py-20 md:py-28 px-6 bg-neutral-950 border-t border-white/5 relative overflow-hidden"
                // අලුතින් එකතු කළ කොටස: Section එකට Ref එකක් දෙනවා, ඒකෙන් තමයි මේක පේනවාද නැද්ද කියලා බලන්නේ
                ref={(el) => {
                    if (el) {
                        const observer = new IntersectionObserver(
                            ([entry]) => {
                                // Window එකේ (window object) swiper එක save කරගන්නවා
                                if (window.teamSwiper) {
                                    if (entry.isIntersecting) {
                                        window.teamSwiper.autoplay.start(); // Section එක දැක්කම Start කරනවා
                                    } else {
                                        window.teamSwiper.autoplay.stop(); // Section එක පේන්නේ නැත්නම් නතර කරනවා
                                    }
                                }
                            },
                            { threshold: 0.3 } // Section එකෙන් 30% ක් පෙනුනම තමයි වැඩ කරන්න පටන් ගන්නේ
                        );
                        observer.observe(el);
                    }
                }}
            >
                <div className="max-w-7xl mx-auto relative z-10">
                    <RevealOnScroll>
                        <div className="mb-16 md:mb-20 text-center">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.12)] mb-5">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// The Squad
                                </span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-[1.03]">
                                MEET THE{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                    MINDS
                                </span>
                            </h2>
                            <p className="text-[#A1A1AA] text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
                                The elite engineers and strategists behind Callisto&apos;s digital dominance.
                            </p>
                            <div className="mt-6 h-[2px] w-28 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto rounded-full" />
                        </div>
                    </RevealOnScroll>

                    {/* Swiper එක මෙතනින් පටන් ගන්නවා */}
                    <Swiper
                        // අලුතින් එකතු කළ කොටස: Swiper එක load වුණ ගමන් ඒක window එකට save කරගන්නවා පාලනය කරන්න ලේසි වෙන්න
                        onSwiper={(swiper) => {
                            window.teamSwiper = swiper;
                            swiper.autoplay.stop(); // මුලින්ම load වෙද්දී ඉබේම දුවන එක නතර කරලා තියනවා
                        }}
                        modules={[Pagination, Autoplay]}
                        spaceBetween={32}
                        slidesPerView={1}
                        pagination={{ clickable: true, dynamicBullets: true }}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 },
                        }}
                        className="w-full pb-16 cursor-grab active:cursor-grabbing"
                    >
                        {[
                            {
                                name: "Kehan Hasalawa",
                                role: "Founder / CEO",
                                img: kehanImg,
                                socials: {
                                    github: "https://github.com/Hasalawa",
                                    linkedin: "https://www.linkedin.com/in/kehan-hasalawa-a93027196/",
                                    facebook: "https://www.facebook.com/hewa.k.hasalawa"
                                }
                            },
                            {
                                name: "Tharindra Dasuni",
                                role: "Co-Founder / CHRO",
                                img: tharindraImg,
                                socials: {
                                    github: "https://github.com/TharindraDasuni",
                                    linkedin: "https://www.linkedin.com/in/tharindradasuni/"

                                }
                            },
                            {
                                name: "Sahan Dilshan",
                                role: "Director / CFO",
                                img: sahanImg,
                                socials: {
                                    github: "https://github.com/Sahan20030814",
                                    linkedin: "https://www.linkedin.com/in/sahan-dilshan-9a586a331/",
                                    facebook: "https://www.facebook.com/profile.php?id=100078910270762"
                                }
                            },
                            {
                                name: "Thushara Jayanga",
                                role: "Director / CTO",
                                img: thusharaImg,
                                socials: {
                                    github: "https://github.com/thusharaJIAT",
                                    linkedin: "https://www.linkedin.com/in/thushara-jayanga-b3bb73390/"
                                }
                            },
                            {
                                name: "Prasanna Lakshan",
                                role: "Director / Software Engineer",
                                img: prasannaImg,
                                socials: {
                                    github: "https://github.com/shan2003034",
                                    linkedin: "https://www.linkedin.com/in/prasannalakshan/"
                                }
                            },
                            {
                                name: "Krishan Chirantha",
                                role: "Director / Software Engineer",
                                img: krishanImg,
                                socials: {
                                    github: "https://github.com/kishan-chirantha",
                                    linkedin: "https://www.linkedin.com/in/kishan-chirantha-9b03502a5/"
                                }
                            }
                        ].map((member, idx) => (
                            <SwiperSlide key={idx} className="pb-8">
                                <RevealOnScroll delay={idx * 0.1}>
                                    <TeamMemberCard {...member} />
                                </RevealOnScroll>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            {/* --- CONTACT SECTION --- */}
            <section className="py-24 md:py-32 bg-[#050505] relative z-10 overflow-hidden border-t border-white/5" id="contact">
                {/* Ambient background depth glows */}
                <div className="absolute -top-24 -left-24 w-[460px] h-[460px] bg-red-600/[0.07] rounded-full blur-[140px] pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] bg-orange-600/[0.06] rounded-full blur-[140px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">

                        {/* Left Column: Info & Direct Contacts */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.55, ease: 'easeOut' }}
                            className="lg:col-span-5 flex flex-col justify-between gap-8 lg:h-full"
                        >
                            <div>
                                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                                    </span>
                                    <span className="text-[11px] font-mono text-gray-300 uppercase tracking-[0.2em]">
                                        /// DIRECT CHANNEL · ALWAYS-ON
                                    </span>
                                </div>

                                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-[1.03]">
                                    READY TO <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                        START?
                                    </span>
                                </h2>

                                <p className="text-gray-400 text-base sm:text-lg mt-5 max-w-md leading-relaxed">
                                    Reach out to us for a consultation. Whether it&apos;s a new enterprise platform, cloud architecture, or a security audit, our engineering squad is ready to help—with{' '}
                                    <span className="text-gray-200 font-medium">NDA-protected reviews</span> and{' '}
                                    <span className="text-gray-200 font-medium">guaranteed responses in under 24 hours</span>.
                                </p>
                            </div>

                            {/* Direct Contact Glassmorphic Cards */}
                            <div className="space-y-3.5">
                                {/* Phone */}
                                <a
                                    href="tel:+94740729268"
                                    className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-neutral-950/75 backdrop-blur-xl border border-white/10 hover:border-red-500/45 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(220,38,38,0.12)]"
                                >
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 shrink-0 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-all duration-300">
                                            <Phone size={20} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-gray-400 mb-0.5">Call Us</p>
                                            <p className="text-white font-bold text-base sm:text-lg tracking-tight group-hover:text-red-100 transition-colors">
                                                +94 74 072 9268
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowUpRight size={17} className="text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                                </a>

                                {/* Email */}
                                <a
                                    href="mailto:callistosoftwaresolution@gmail.com"
                                    className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-neutral-950/75 backdrop-blur-xl border border-white/10 hover:border-red-500/45 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(220,38,38,0.12)]"
                                >
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 shrink-0 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-all duration-300">
                                            <Mail size={20} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-gray-400 mb-0.5">Email Us</p>
                                            <p className="text-white font-bold text-sm sm:text-base tracking-tight break-all sm:break-normal group-hover:text-red-100 transition-colors">
                                                callistosoftwaresolution@gmail.com
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowUpRight size={17} className="text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                                </a>

                                {/* Location */}
                                <div className="group flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-neutral-950/75 backdrop-blur-xl border border-white/10 hover:border-red-500/35 transition-all duration-300">
                                    <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 shrink-0 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-all duration-300">
                                        <MapPin size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-gray-400 mb-0.5">Visit Us</p>
                                        <p className="text-white font-bold text-base sm:text-lg tracking-tight">Matara, Sri Lanka</p>
                                        <p className="text-xs text-gray-500 mt-0.5">GMT+5:30 · Partnering with clients globally</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Elevated Glassmorphic Form Container */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
                            className="lg:col-span-7 flex flex-col lg:h-full"
                        >
                            <div className="flex-1 flex flex-col h-full p-[1px] rounded-[2rem] bg-gradient-to-b from-red-500/40 via-white/10 to-white/5 shadow-[0_25px_80px_rgba(0,0,0,0.75)]">
                                <div className="flex-1 flex flex-col h-full bg-gradient-to-b from-[#0e0e11]/95 via-[#09090b]/95 to-[#060608]/98 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 rounded-[calc(2rem-1px)] relative overflow-hidden">
                                    {/* Top glowing accent hairline & soft corner glow */}
                                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/80 to-transparent" />
                                    <div className="absolute -top-28 -right-28 w-72 h-72 bg-gradient-to-br from-red-600/15 to-orange-500/10 rounded-full blur-[90px] pointer-events-none" />

                                    {/* Form Header */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-7 border-b border-white/[0.07] relative z-10">
                                        <div>
                                            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-400 block mb-1">
                                                /// PROJECT INQUIRY
                                            </span>
                                            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                                                Send Us a Message
                                            </h3>
                                        </div>
                                        <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-gray-400 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-full">
                                            <Lock size={11} className="text-red-500" />
                                            Encrypted
                                        </span>
                                    </div>

                                    {/* --- EMAIL CONFIRMATION OVERLAY --- */}
                                    <AnimatePresence>
                                        {showConfirm && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.96 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.96 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute inset-0 z-50 flex items-center justify-center bg-[#070709]/95 backdrop-blur-xl rounded-[calc(2rem-1px)] p-6"
                                            >
                                                <div className="text-center p-7 sm:p-8 border border-red-500/30 rounded-3xl bg-[#0b0b0e]/95 shadow-[0_0_50px_rgba(220,38,38,0.2)] max-w-md w-full relative overflow-hidden">
                                                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                                                    <div className="w-14 h-14 bg-red-600/15 border border-red-500/35 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_25px_rgba(220,38,38,0.3)]">
                                                        <ShieldCheck className="text-red-500" size={28} />
                                                    </div>
                                                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2">Confirm Email</h3>
                                                    <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                                        Is the entered email address correct? Our team will reply here:
                                                        <br />
                                                        <span className="text-red-400 font-mono font-bold text-sm bg-red-950/50 border border-red-500/30 px-3.5 py-1.5 rounded-lg inline-block mt-3 tracking-wide break-all">
                                                            {formData.email.trim()}
                                                        </span>
                                                    </p>
                                                    <div className="flex gap-3 justify-center">
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowConfirm(false)}
                                                            className="px-5 py-2.5 rounded-xl border border-white/15 bg-white/[0.03] text-gray-300 hover:bg-white/[0.08] hover:text-white transition-all font-mono text-xs uppercase tracking-wider"
                                                        >
                                                            NO, EDIT
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={confirmAndSend}
                                                            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.45)] font-mono text-xs uppercase tracking-wider flex items-center gap-2"
                                                        >
                                                            <Send size={13} /> YES, SEND
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col gap-5 relative z-10">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            {/* Name */}
                                            <div className="flex flex-col space-y-2">
                                                <label className="text-xs font-mono text-gray-300 uppercase tracking-[0.14em] flex items-center gap-2">
                                                    <User size={13} className="text-red-500" /> Name
                                                </label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:bg-black/60 focus:border-red-500/70 focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
                                                    placeholder="John Doe"
                                                />
                                            </div>

                                            {/* Company (Optional) */}
                                            <div className="flex flex-col space-y-2">
                                                <label className="text-xs font-mono text-gray-300 uppercase tracking-[0.14em] flex items-center justify-between gap-2">
                                                    <span className="flex items-center gap-2">
                                                        <Building2 size={13} className="text-red-500" /> Company
                                                    </span>
                                                    <span className="text-[10px] font-mono text-gray-500 normal-case tracking-normal">
                                                        (Optional)
                                                    </span>
                                                </label>
                                                <input
                                                    type="text"
                                                    name="company"
                                                    value={formData.company}
                                                    onChange={handleChange}
                                                    className="bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:bg-black/60 focus:border-red-500/70 focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
                                                    placeholder="Company Inc. (Optional)"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            {/* Email */}
                                            <div className="flex flex-col space-y-2">
                                                <label className="text-xs font-mono text-gray-300 uppercase tracking-[0.14em] flex items-center gap-2">
                                                    <Mail size={13} className="text-red-500" /> Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:bg-black/60 focus:border-red-500/70 focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
                                                    placeholder="john@company.com"
                                                />
                                            </div>

                                            {/* Service Dropdown */}
                                            <div className="flex flex-col space-y-2">
                                                <label className="text-xs font-mono text-gray-300 uppercase tracking-[0.14em] flex items-center gap-2">
                                                    <Terminal size={13} className="text-red-500" /> Service
                                                </label>
                                                <div className="relative">
                                                    <select
                                                        name="service"
                                                        value={formData.service}
                                                        onChange={handleChange}
                                                        className={`w-full bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 rounded-xl pl-4 pr-10 py-3.5 text-sm focus:outline-none focus:bg-black/60 focus:border-red-500/70 focus:ring-2 focus:ring-red-500/20 transition-all duration-200 appearance-none cursor-pointer ${formData.service ? 'text-white' : 'text-gray-500'}`}
                                                    >
                                                        <option value="" disabled className="bg-[#0a0a0a] text-gray-500">Select a Service...</option>
                                                        {servicesList.map((srv, idx) => (
                                                            <option key={idx} value={srv} className="bg-[#0a0a0a] text-white">{srv}</option>
                                                        ))}
                                                    </select>
                                                    <ChevronDown size={16} className="text-gray-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div className="flex-1 flex flex-col space-y-2">
                                            <label className="text-xs font-mono text-gray-300 uppercase tracking-[0.14em] flex items-center gap-2">
                                                <MessageSquare size={13} className="text-red-500" /> Tell us about your project
                                            </label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                rows="4"
                                                className="flex-1 min-h-[120px] bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:bg-black/60 focus:border-red-500/70 focus:ring-2 focus:ring-red-500/20 transition-all duration-200 resize-none leading-relaxed"
                                                placeholder="Describe your requirements, goals, and target timeline..."
                                            />
                                        </div>

                                        {/* Inline Error & Success Messages */}
                                        <AnimatePresence mode="wait">
                                            {status === 'error' && (
                                                <motion.div
                                                    key="contact-error"
                                                    initial={{ opacity: 0, y: -8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -8 }}
                                                    role="alert"
                                                    className="p-3.5 bg-red-950/45 border border-red-500/40 rounded-xl text-red-300 text-xs sm:text-sm font-mono flex items-center gap-3"
                                                >
                                                    <AlertCircle size={16} className="text-red-500 shrink-0" />
                                                    <span>{errorMessage}</span>
                                                </motion.div>
                                            )}
                                            {status === 'success' && (
                                                <motion.div
                                                    key="contact-success"
                                                    initial={{ opacity: 0, y: -8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -8 }}
                                                    role="status"
                                                    className="p-3.5 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs sm:text-sm font-mono flex items-center gap-3"
                                                >
                                                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                                                    <span>Transmission completed. We will contact you shortly.</span>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {/* Submit Button */}
                                        <div className="pt-2 mt-auto">
                                            <button
                                                type="submit"
                                                disabled={status === 'loading'}
                                                className={`w-full group relative px-10 py-4 bg-gradient-to-r from-red-600 via-red-600 to-orange-600 hover:from-red-500 hover:via-red-600 hover:to-orange-500 text-white font-black tracking-[0.2em] text-xs sm:text-sm rounded-xl overflow-hidden transition-all duration-300 shadow-[0_10px_35px_rgba(220,38,38,0.35)] hover:shadow-[0_16px_45px_rgba(220,38,38,0.55)] hover:-translate-y-0.5 active:translate-y-0 ring-1 ring-red-400/30 ${status === 'loading' ? 'opacity-75 cursor-wait hover:translate-y-0' : ''}`}
                                            >
                                                <span className="relative z-10 flex items-center justify-center gap-2.5">
                                                    {status === 'loading' ? (
                                                        <>
                                                            <Loader2 size={17} className="animate-spin" />
                                                            TRANSMITTING...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                                            SEND MESSAGE
                                                        </>
                                                    )}
                                                </span>
                                                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full ease-in-out" />
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            <Footer navigateTo={navigateTo} />
        </div>
    );
}

export default Home;
