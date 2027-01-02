import React, { useState, useEffect, useRef } from 'react';
import {
    motion,
    useScroll,
    useSpring,
    AnimatePresence,
    useInView,
    useReducedMotion,
} from 'framer-motion';
import {
    AlertCircle,
    AlertTriangle,
    ArrowLeft,
    ArrowUpRight,
    Building2,
    Check,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Code,
    Cpu,
    Layers,
    Loader2,
    Mail,
    Send,
    ShieldCheck,
    Sparkles,
    Terminal,
    User,
    Wifi,
    X,
    Zap,
} from 'lucide-react';
import { ParticleBackground } from '../components/Shared';
import Footer from '../components/Footer';
import { LoadingScreen } from '../components/PageComponents';
import { getProjectById, getRelatedProjects } from '../data/projects';
import { validateNewsletterEmail } from '../utils/emailValidation';

// --- UTILITY: SUBTLE ARCHITECTURAL GRID & AMBIENT SCANLINE ---
const CaseStudyAtmosphere = () => (
    <>
        <div
            className="fixed inset-0 pointer-events-none z-[1] opacity-25"
            style={{
                backgroundImage: `
                    linear-gradient(to right, rgba(220, 38, 38, 0.08) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(220, 38, 38, 0.08) 1px, transparent 1px)
                `,
                backgroundSize: '64px 64px',
                maskImage: 'radial-gradient(ellipse 80% 60% at 50% 15%, black 35%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 15%, black 35%, transparent 100%)',
            }}
        />
        <div className="fixed inset-0 pointer-events-none z-[40] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.08)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.008),rgba(0,0,255,0.02))] bg-[length:100%_3px,3px_100%] opacity-20 mix-blend-overlay" />
    </>
);

// --- UTILITY: GPU-ACCELERATED REDUCED-MOTION-AWARE SCROLL REVEAL ---
const CaseStudyReveal = ({ children, delay = 0, className = '' }) => {
    const prefersReducedMotion = useReducedMotion();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.12 });
    const isVisible = prefersReducedMotion || isInView;

    return (
        <div ref={ref} className={className}>
            <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
                transition={
                    prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
                }
                className="h-full will-change-transform"
            >
                {children}
            </motion.div>
        </div>
    );
};

// --- COMPONENT: ELEVATED VISUAL GALLERY SHOWCASE ---
const ProjectVisualShowcase = ({ images, captions, title }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const safeImages = images && images.length > 0 ? images : [];
    const total = safeImages.length;

    useEffect(() => {
        if (total <= 1 || isPaused) return undefined;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % total);
        }, 4500);
        return () => clearInterval(timer);
    }, [total, isPaused]);

    if (total === 0) return null;

    const activeIndex = currentIndex % total;
    const activeCaption = captions?.[activeIndex] || `${title} — Production Interface`;

    const handleNext = () => setCurrentIndex((prev) => (prev + 1) % total);
    const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + total) % total);

    return (
        <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="p-[1px] rounded-[2rem] bg-gradient-to-b from-red-500/45 via-white/15 to-white/5 shadow-[0_28px_90px_rgba(0,0,0,0.75)] group"
        >
            <div className="relative rounded-[calc(2rem-1px)] overflow-hidden bg-[#0a0a0d] aspect-[16/10] sm:aspect-[16/9]">
                {/* Top glowing hairline */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-400/80 to-transparent z-30 pointer-events-none" />

                <AnimatePresence mode="wait">
                    <motion.img
                        key={`${title}-${activeIndex}`}
                        src={safeImages[activeIndex]}
                        alt={activeCaption}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>

                {/* Refined dark scrim for caption legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/25 to-transparent pointer-events-none z-10" />

                {/* Top-left live showcase badge */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-xl border border-white/15 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    VISUAL SHOWCASE · 0{activeIndex + 1} / 0{total}
                </div>

                {/* Prev / Next Navigation Buttons with matching radial hover */}
                {total > 1 && (
                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between items-center z-20 pointer-events-none">
                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous project image"
                            className="pointer-events-auto group/arrow relative overflow-hidden p-2.5 sm:p-3 rounded-full bg-black/65 border border-white/15 hover:border-orange-400/70 text-gray-200 hover:text-white backdrop-blur-xl transition-all duration-300 shadow-xl hover:shadow-[0_0_24px_rgba(239,68,68,0.5)] active:scale-95"
                        >
                            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_#f97316_0%,_#ef4444_55%,_#b91c1c_100%)] opacity-0 group-hover/arrow:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            <ChevronLeft size={18} className="relative z-10" />
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next project image"
                            className="pointer-events-auto group/arrow relative overflow-hidden p-2.5 sm:p-3 rounded-full bg-black/65 border border-white/15 hover:border-orange-400/70 text-gray-200 hover:text-white backdrop-blur-xl transition-all duration-300 shadow-xl hover:shadow-[0_0_24px_rgba(239,68,68,0.5)] active:scale-95"
                        >
                            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_#f97316_0%,_#ef4444_55%,_#b91c1c_100%)] opacity-0 group-hover/arrow:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            <ChevronRight size={18} className="relative z-10" />
                        </button>
                    </div>
                )}

                {/* Bottom Caption & Slide Indicators */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <p className="text-xs sm:text-sm text-gray-200 font-medium max-w-xl leading-snug drop-shadow">
                        {activeCaption}
                    </p>
                    {total > 1 && (
                        <div className="flex items-center gap-2 shrink-0">
                            {safeImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setCurrentIndex(idx)}
                                    aria-label={`View image ${idx + 1}`}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                        idx === activeIndex
                                            ? 'w-8 bg-gradient-to-r from-red-500 to-orange-500 shadow-[0_0_12px_rgba(239,68,68,0.8)]'
                                            : 'w-2 bg-white/30 hover:bg-white/60'
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ProjectDetail = ({ projectId, onBack, navigateTo }) => {
    const project = getProjectById(projectId);
    const relatedProjects = getRelatedProjects(project.id, 3);
    const ProjectIcon = project.icon;

    const [loading, setLoading] = useState(true);
    const [prevProjectId, setPrevProjectId] = useState(projectId);
    const [showBuildAlert, setShowBuildAlert] = useState(false);
    const [showContactModal, setShowContactModal] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [status, setStatus] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        service: project.title,
        message: '',
    });

    const alertTimeoutRef = useRef(null);
    const closeTimeoutRef = useRef(null);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    const servicesList = [
        'Custom Software Development',
        'Web Application Development',
        'Mobile App Development (iOS & Android)',
        'UI/UX Design & Prototyping',
        'E-Commerce Solutions',
        'Cloud Architecture & DevOps',
        'QA & Test Automation',
        'Enterprise ERP/CRM Systems',
        'Software Maintenance & Support',
    ];

    // Cleanly reset view-local states when switching between projects via Related Projects
    if (prevProjectId !== projectId) {
        setPrevProjectId(projectId);
        setShowBuildAlert(false);
        setShowContactModal(false);
        setShowConfirm(false);
        setStatus('');
        setErrorMessage('');
        setFormData((prev) => ({ ...prev, service: project.title }));
    }

    useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setTimeout(() => setLoading(false), 950);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [projectId]);

    useEffect(() => {
        document.body.style.overflow = showContactModal ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showContactModal]);

    useEffect(() => {
        return () => {
            if (alertTimeoutRef.current) clearTimeout(alertTimeoutRef.current);
            if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
        };
    }, []);

    const handleInitiateBuild = () => {
        if (showBuildAlert || showContactModal) return;

        setFormData((prev) => ({ ...prev, service: project.title }));
        setStatus('');
        setErrorMessage('');
        setShowBuildAlert(true);

        alertTimeoutRef.current = setTimeout(() => {
            setShowBuildAlert(false);
            setShowContactModal(true);
        }, 1600);
    };

    const handleCloseModal = () => {
        setShowContactModal(false);
        setShowConfirm(false);
        setStatus('');
        setErrorMessage('');
    };

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.service.trim() || !formData.message.trim()) {
            setStatus('error');
            setErrorMessage('Please fill in all required fields.');
            return;
        }
        const emailValidation = validateNewsletterEmail(formData.email);
        if (!emailValidation.valid) {
            setStatus('error');
            setErrorMessage(emailValidation.message);
            return;
        }
        setErrorMessage('');
        setShowConfirm(true);
    };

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
                    source: 'project_detail',
                    service_or_project: formData.service,
                    metadata: {
                        projectId,
                        referencedProject: project.title,
                        projectCategory: project.category,
                    },
                }),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', company: '', email: '', service: project.title, message: '' });
                closeTimeoutRef.current = setTimeout(() => {
                    setStatus('');
                    setShowContactModal(false);
                }, 3000);
            } else {
                const errData = await response.json().catch(() => null);
                throw new Error(errData?.message || 'Failed to send');
            }
        } catch (err) {
            setStatus('error');
            setErrorMessage(
                err?.message && err.message !== 'Failed to send'
                    ? err.message
                    : 'Failed to send the message. Please try again later.'
            );
        }
    };

    const handleScrollToArchitecture = () => {
        const el = document.getElementById('project-architecture');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    if (loading) {
        return <LoadingScreen title="CALLISTO" subtitle="CASE STUDY INITIALIZING..." />;
    }

    const titleWords = project.title.split(' ');
    const hasMultipleWords = titleWords.length > 1;
    const titleLead = hasMultipleWords ? titleWords.slice(0, -1).join(' ') : '';
    const titleAccent = hasMultipleWords ? titleWords[titleWords.length - 1] : project.title;

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-24 relative font-sans overflow-x-hidden selection:bg-red-600 selection:text-white md:cursor-none">
            {/* Ambient Brand Depth Orbs & Architectural Grid */}
            <div className="fixed -top-36 -left-36 w-[520px] h-[520px] bg-red-600/[0.09] rounded-full blur-[150px] pointer-events-none z-0" />
            <div className="fixed top-[42%] -right-40 w-[480px] h-[480px] bg-orange-600/[0.06] rounded-full blur-[160px] pointer-events-none z-0" />
            <CaseStudyAtmosphere />

            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 z-[100] origin-left shadow-[0_0_15px_rgba(220,38,38,0.8)]"
                style={{ scaleX }}
            />
            <ParticleBackground />

            {/* --- FIXED GLASSMORPHIC TOP HEADER --- */}
            <div className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 py-4 flex justify-between items-center pointer-events-none">
                <button
                    type="button"
                    onClick={onBack}
                    className="pointer-events-auto flex items-center gap-2.5 bg-neutral-900/80 backdrop-blur-xl pl-2 pr-5 py-2 rounded-full border border-white/10 hover:border-red-500/40 transition-colors shadow-2xl text-left"
                >
                    <div className="relative flex items-center justify-center w-11 h-11 flex-shrink-0">
                        <motion.div
                            className="absolute inset-0 rounded-full border border-red-600/30 border-t-red-500"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.div
                            className="absolute inset-1.5 rounded-full border border-red-600/20 border-b-red-500"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                        <div className="relative w-7 h-7 bg-black rounded-full border border-red-500/50 shadow-[0_0_15px_rgba(220,38,38,0.5)] overflow-hidden flex items-center justify-center">
                            <img src="/logo.png" alt="Callisto Logo" className="w-full h-full object-cover opacity-90" />
                        </div>
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="font-black tracking-[0.2em] text-sm text-white leading-none mb-1">CALLISTO</span>
                        <span className="font-mono text-[9px] text-gray-400 tracking-widest leading-none opacity-80">
                            SOFTWARE SOLUTION (PVT) LTD
                        </span>
                    </div>
                </button>

                <div className="pointer-events-auto hidden md:flex items-center gap-3">
                    <div className="flex items-center gap-2.5 bg-neutral-900/70 backdrop-blur-xl px-4 py-2.5 rounded-full border border-white/10">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-widest">
                            SYSTEM ONLINE
                        </span>
                        <Wifi size={13} className="text-gray-500" />
                    </div>
                    <button
                        type="button"
                        onClick={handleInitiateBuild}
                        className="px-4 py-2.5 rounded-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white text-[11px] font-mono font-bold tracking-widest uppercase border border-red-400/40 shadow-[0_0_20px_rgba(220,38,38,0.35)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] transition-all flex items-center gap-1.5"
                    >
                        INITIATE BUILD <ArrowUpRight size={13} />
                    </button>
                </div>
            </div>

            {/* --- BUILD REQUEST NOTIFICATION TOAST ALERT --- */}
            <AnimatePresence>
                {showBuildAlert && (
                    <motion.div
                        initial={{ opacity: 0, x: 60, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 60, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="fixed top-6 right-6 z-[160] bg-[#0a0a0d]/95 backdrop-blur-2xl border border-red-500/40 p-5 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.35)] w-[92%] max-w-sm overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_15px_rgba(220,38,38,0.8)]" />
                        <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 rounded-xl bg-red-950/60 border border-red-500/50 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                                <span className="animate-ping absolute inset-0 rounded-xl bg-red-500/30" />
                                <Cpu className="text-red-500 relative z-10 animate-pulse" size={22} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                                    <span className="text-[10px] font-mono text-red-500 font-bold tracking-[0.2em] uppercase">
                                        BUILD PROTOCOL READY
                                    </span>
                                </div>
                                <h4 className="text-white font-black text-sm tracking-wide uppercase truncate">
                                    INITIALIZING INQUIRY
                                </h4>
                                <p className="text-gray-400 text-xs font-mono mt-0.5 truncate">
                                    Opening build manifest for <span className="text-red-400 font-semibold">{project.title}</span>...
                                </p>
                            </div>
                        </div>

                        <div className="mt-3.5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                            <span className="text-red-400/80 flex items-center gap-1.5">
                                <Zap size={11} className="text-red-500 animate-pulse" />
                                SYS_ROUTING // SECURE_SOCKET
                            </span>
                            <span className="text-gray-400">READY</span>
                        </div>
                        <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1.5">
                            <motion.div
                                className="h-full bg-gradient-to-r from-red-600 via-orange-500 to-red-600"
                                initial={{ width: '0%' }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 1.6, ease: 'linear' }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- INITIATE SIMILAR BUILD POPUP CONTACT MODAL (100% PRESERVED FLOW) --- */}
            <AnimatePresence>
                {showContactModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCloseModal}
                        className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 25 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 25 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#0a0a0d]/95 backdrop-blur-2xl border border-red-500/25 p-6 md:p-10 rounded-[2rem] shadow-[0_0_80px_rgba(220,38,38,0.25)] relative overflow-hidden w-full max-w-2xl my-8 group/modal"
                        >
                            <div className="absolute -top-32 -right-32 w-80 h-80 bg-red-600/15 rounded-full blur-[100px] pointer-events-none group-hover/modal:bg-red-600/25 transition-all duration-700" />
                            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent shadow-[0_0_20px_rgba(220,38,38,0.8)]" />

                            {/* Modal Header */}
                            <div className="flex items-start justify-between mb-8 relative z-10 border-b border-white/5 pb-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                                        <span className="text-red-500 font-mono text-[10px] tracking-[0.25em] uppercase font-bold">
                                            /// PROJECT INQUIRY // CALLISTO SECURE
                                        </span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight flex items-center gap-2.5 flex-wrap">
                                        INITIATE{' '}
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                            SIMILAR BUILD
                                        </span>
                                    </h3>
                                    <p className="text-gray-400 text-xs font-mono mt-1">
                                        Deploy a tailored software architecture modeled after {project.title}.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    aria-label="Close inquiry modal"
                                    className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-red-500/60 hover:bg-red-600/20 transition-all hover:rotate-90 duration-300 shadow-md shrink-0"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Email Confirmation Overlay */}
                            <AnimatePresence>
                                {showConfirm && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.94 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.94 }}
                                        className="absolute inset-0 z-50 flex items-center justify-center bg-[#0a0a0d]/98 backdrop-blur-xl rounded-[2rem] p-6"
                                    >
                                        <div className="text-center p-8 border border-red-500/30 rounded-3xl bg-black/80 shadow-[0_0_50px_rgba(220,38,38,0.25)] max-w-md w-full relative overflow-hidden">
                                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                                            <div className="w-16 h-16 bg-red-950/60 border border-red-500/40 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(220,38,38,0.4)]">
                                                <ShieldCheck className="text-red-500" size={32} />
                                            </div>
                                            <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">
                                                Authorize Transmission
                                            </h3>
                                            <p className="text-gray-300 mb-6 font-sans text-sm leading-relaxed">
                                                Verify your contact email address. Our engineering team will dispatch the project build proposal here:
                                                <br />
                                                <span className="text-red-400 font-mono font-bold text-sm bg-red-950/60 border border-red-500/40 px-3.5 py-1.5 rounded-lg inline-block mt-3 tracking-wide break-all shadow-inner">
                                                    {formData.email.trim()}
                                                </span>
                                            </p>
                                            <div className="flex gap-4 justify-center">
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirm(false)}
                                                    className="px-6 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all font-sans text-xs font-semibold tracking-wider"
                                                >
                                                    ABORT / EDIT
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={confirmAndSend}
                                                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.5)] font-sans text-xs tracking-wider flex items-center gap-2"
                                                >
                                                    <Send size={14} /> AUTHORIZE & TRANSMIT
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Form */}
                            <form onSubmit={handleSubmit} noValidate className="space-y-5 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="flex flex-col space-y-2">
                                        <label className="text-xs md:text-sm font-sans font-semibold text-gray-200 tracking-wide flex items-center gap-2">
                                            <User size={15} className="text-red-500" /> Client Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/50 transition-all font-sans text-sm"
                                            placeholder="Enter your full name"
                                        />
                                    </div>
                                    <div className="flex flex-col space-y-2">
                                        <label className="text-xs md:text-sm font-sans font-semibold text-gray-200 tracking-wide flex items-center gap-2">
                                            <Building2 size={15} className="text-red-500" /> Company / Organization (Optional)
                                        </label>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/50 transition-all font-sans text-sm"
                                            placeholder="e.g. Acme Enterprises (Optional)"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="flex flex-col space-y-2">
                                        <label className="text-xs md:text-sm font-sans font-semibold text-gray-200 tracking-wide flex items-center gap-2">
                                            <Mail size={15} className="text-red-500" /> Business Email Address
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/50 transition-all font-sans text-sm"
                                            placeholder="you@company.com"
                                        />
                                    </div>
                                    <div className="flex flex-col space-y-2">
                                        <label className="text-xs md:text-sm font-sans font-semibold text-gray-200 tracking-wide flex items-center gap-2">
                                            <Terminal size={15} className="text-red-500" /> Project / Service Scope
                                        </label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/50 transition-all font-sans text-sm appearance-none cursor-pointer"
                                        >
                                            <option value={project.title} className="bg-[#0a0a0a] text-white">
                                                Similar to {project.title} (Selected)
                                            </option>
                                            {servicesList
                                                .filter((s) => s !== project.title)
                                                .map((srv, idx) => (
                                                    <option key={idx} value={srv} className="bg-[#0a0a0a] text-white">
                                                        {srv}
                                                    </option>
                                                ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="flex flex-col space-y-2">
                                    <label className="text-xs md:text-sm font-sans font-semibold text-gray-200 tracking-wide flex items-center justify-between">
                                        <span className="flex items-center gap-2">
                                            <Code size={15} className="text-red-500" /> Project Specifications & Goals
                                        </span>
                                        <span className="text-[11px] font-mono text-red-400/90 bg-red-950/50 border border-red-500/30 px-2 py-0.5 rounded font-normal">
                                            REQUIRED
                                        </span>
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/50 transition-all resize-none font-sans text-sm"
                                        placeholder="Outline your requirements, target platforms, custom features, timeline, and deliverables..."
                                    />
                                </div>

                                {status === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3.5 bg-red-950/40 border border-red-500/40 rounded-xl text-red-300 text-xs font-mono flex items-center gap-3 shadow-inner"
                                    >
                                        <AlertCircle size={16} className="text-red-500 shrink-0" />
                                        <span>{errorMessage}</span>
                                    </motion.div>
                                )}

                                {status === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-mono flex items-center gap-3 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                                    >
                                        <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                                        <div>
                                            <p className="font-bold uppercase tracking-wider">BUILD INQUIRY TRANSMITTED</p>
                                            <p className="text-gray-400 text-[11px] mt-0.5">
                                                We have received your specifications. Our lead engineer will contact you shortly.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className={`w-full group relative px-10 py-4 bg-gradient-to-r from-red-600 via-red-600 to-orange-600 hover:from-red-500 hover:via-red-600 hover:to-orange-500 text-white font-black tracking-widest text-sm rounded-xl overflow-hidden transition-all shadow-[0_10px_35px_rgba(220,38,38,0.4)] hover:shadow-[0_16px_45px_rgba(220,38,38,0.6)] ring-1 ring-red-400/35 ${
                                            status === 'loading' ? 'opacity-75 cursor-wait' : ''
                                        }`}
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-3">
                                            {status === 'loading' ? (
                                                <>
                                                    <Loader2 size={18} className="animate-spin text-white" />
                                                    TRANSMITTING INQUIRY...
                                                </>
                                            ) : (
                                                <>
                                                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                                                    TRANSMIT BUILD SPECIFICATIONS
                                                </>
                                            )}
                                        </span>
                                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full ease-in-out pointer-events-none" />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- MAIN CASE STUDY CONTAINER --- */}
            <main key={project.id} className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 relative z-20 mt-8 sm:mt-12">

                {/* Top Navigation & Protocol Pill */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                    <button
                        type="button"
                        onClick={onBack}
                        className="relative flex items-center gap-2.5 text-gray-300 transition-colors group font-mono text-xs sm:text-sm border border-white/10 px-4 py-2.5 rounded-xl bg-neutral-950/75 backdrop-blur-md overflow-hidden hover:text-white hover:border-red-500/45"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                        <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform relative z-10 text-red-500" />
                        <span className="relative z-10 tracking-wider">Back to Featured Work</span>
                    </button>

                    <div className="flex items-center gap-2.5 px-3.5 py-2 bg-white/[0.03] border border-white/10 rounded-xl backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                        <span className="font-mono text-[11px] text-gray-300 tracking-[0.2em] uppercase">
                            SYS_ID // <span className="text-red-400 font-bold">{project.protocolCode || project.id}</span>
                        </span>
                    </div>
                </div>

                {/* --- 1. HERO HEADER SECTION --- */}
                <section className="mb-14">
                    <div className="max-w-4xl mb-10">
                        <div className="inline-flex flex-wrap items-center gap-3 mb-5">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.14)]">
                                <span className="p-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-full text-white">
                                    <ProjectIcon size={12} />
                                </span>
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// CASE STUDY · {project.category}
                                </span>
                            </div>
                        </div>

                        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[1.02] text-white mb-5">
                            {titleLead && <span className="mr-3">{titleLead}</span>}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-red-600">
                                {titleAccent}
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-[#D1D5DB] leading-relaxed max-w-3xl mb-8">
                            {project.summary || project.overview}
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                            <button
                                type="button"
                                onClick={handleInitiateBuild}
                                className="group/btn relative px-7 py-4 bg-gradient-to-r from-red-600 via-red-600 to-orange-600 hover:from-red-500 hover:via-red-600 hover:to-orange-500 text-white font-black tracking-[0.18em] text-xs sm:text-sm rounded-xl overflow-hidden shadow-[0_10px_35px_rgba(220,38,38,0.4)] hover:shadow-[0_16px_45px_rgba(220,38,38,0.6)] ring-1 ring-red-400/35 transition-all duration-300 active:scale-[0.98]"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    <Sparkles size={15} />
                                    INITIATE SIMILAR BUILD
                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                    />
                                </span>
                                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full ease-in-out pointer-events-none" />
                            </button>

                            <button
                                type="button"
                                onClick={handleScrollToArchitecture}
                                className="px-6 py-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-red-500/45 text-gray-200 hover:text-white font-mono text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2"
                            >
                                <Layers size={15} className="text-red-500" />
                                ARCHITECTURE &amp; STACK
                            </button>
                        </div>
                    </div>

                    {/* Horizontal Glassmorphic Metadata Strip */}
                    <CaseStudyReveal className="mb-10">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] rounded-2xl overflow-hidden border border-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.5)]">
                            <div className="bg-[#0a0a0d]/95 backdrop-blur-xl p-5 sm:p-6">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-gray-400 mb-1.5">
                                    Client / Industry
                                </span>
                                <p className="text-sm sm:text-base font-bold text-white leading-snug">{project.client}</p>
                                <p className="text-xs text-[#A1A1AA] mt-0.5">{project.industry}</p>
                            </div>
                            <div className="bg-[#0a0a0d]/95 backdrop-blur-xl p-5 sm:p-6">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-gray-400 mb-1.5">
                                    Timeline
                                </span>
                                <p className="text-sm sm:text-base font-bold text-white leading-snug">{project.duration}</p>
                                <p className="text-xs text-[#A1A1AA] mt-0.5">Delivered {project.year}</p>
                            </div>
                            <div className="bg-[#0a0a0d]/95 backdrop-blur-xl p-5 sm:p-6">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-gray-400 mb-1.5">
                                    Role / Scope
                                </span>
                                <p className="text-sm sm:text-base font-bold text-white leading-snug">{project.role}</p>
                            </div>
                            <div className="bg-[#0a0a0d]/95 backdrop-blur-xl p-5 sm:p-6">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-gray-400 mb-1.5">
                                    Status
                                </span>
                                <div className="inline-flex items-center gap-2 mt-0.5">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                                    </span>
                                    <p className="text-sm sm:text-base font-bold text-emerald-400 leading-snug">
                                        {project.status || 'Production'}
                                    </p>
                                </div>
                                <p className="text-xs text-[#A1A1AA] mt-0.5">Verified Live Release</p>
                            </div>
                        </div>
                    </CaseStudyReveal>

                    {/* Elevated Hero Visual & Gallery Showcase */}
                    <CaseStudyReveal delay={0.08}>
                        <ProjectVisualShowcase
                            key={project.id}
                            images={project.images}
                            captions={project.galleryCaptions}
                            title={project.title}
                        />
                    </CaseStudyReveal>
                </section>

                {/* --- 2. IMPACT & KPI METRICS STRIP (MATCHING UPGRADED HOME STATS AESTHETIC) --- */}
                {project.metrics && project.metrics.length > 0 && (
                    <section className="mb-20">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                            {project.metrics.map((metric, idx) => (
                                <CaseStudyReveal key={`${project.id}-metric-${idx}`} delay={idx * 0.06} className="h-full">
                                    <div className="group relative flex flex-col items-center justify-center text-center px-4 py-6 sm:px-6 sm:py-7 rounded-2xl bg-gradient-to-b from-neutral-900/80 via-[#0a0a0c]/90 to-[#060608]/95 backdrop-blur-xl border border-white/10 hover:border-red-500/45 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(220,38,38,0.18)] overflow-hidden h-full">
                                        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 group-hover:via-red-500/80 to-transparent transition-all duration-500" />
                                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-36 h-24 bg-gradient-to-r from-red-600/20 to-orange-500/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                        <span className="absolute top-3 right-3.5 font-mono text-[10px] tracking-widest text-gray-600/80 group-hover:text-red-400/80 transition-colors select-none">
                                            0{idx + 1}
                                        </span>

                                        <div className="relative z-10 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-3 flex items-baseline justify-center tabular-nums leading-none">
                                            <span>{metric.val}</span>
                                            {metric.suffix && (
                                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 ml-0.5">
                                                    {metric.suffix}
                                                </span>
                                            )}
                                        </div>

                                        <div className="relative z-10 w-12 h-[1px] bg-gradient-to-r from-transparent via-white/25 group-hover:w-16 group-hover:via-red-500/80 to-transparent mb-3 transition-all duration-300" />

                                        <div className="relative z-10 flex flex-col items-center">
                                            <div className="text-[#F3F4F6] group-hover:text-white text-xs sm:text-sm uppercase tracking-[0.16em] font-mono font-bold leading-snug transition-colors">
                                                {metric.label}
                                            </div>
                                            {metric.detail && (
                                                <div className="text-[#A1A1AA] group-hover:text-gray-300 text-xs font-sans mt-1 leading-snug transition-colors">
                                                    {metric.detail}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </CaseStudyReveal>
                            ))}
                        </div>
                    </section>
                )}

                {/* --- 3. EXECUTIVE OVERVIEW & CHALLENGE VS. SOLUTION SPLIT --- */}
                <section className="mb-20 space-y-10">
                    {/* Executive Overview */}
                    <CaseStudyReveal>
                        <div className="rounded-3xl bg-gradient-to-b from-[#0e0e12]/90 to-[#070709]/95 border border-white/10 p-7 sm:p-10 backdrop-blur-xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />
                            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-400 font-semibold block mb-2">
                                /// EXECUTIVE OVERVIEW
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-5">
                                Context &amp; Mission Objective
                            </h2>
                            <div className="space-y-4 pl-5 border-l-2 border-red-600/60 text-base sm:text-lg text-[#D1D5DB] leading-relaxed max-w-4xl">
                                {(project.overviewParagraphs && project.overviewParagraphs.length > 0
                                    ? project.overviewParagraphs
                                    : [project.overview]
                                ).map((para, idx) => (
                                    <p key={idx}>{para}</p>
                                ))}
                            </div>
                        </div>
                    </CaseStudyReveal>

                    {/* Balanced Challenge vs. Engineering Solution Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                        {/* The Challenge */}
                        <CaseStudyReveal className="h-full">
                            <div className="h-full flex flex-col p-[1px] rounded-3xl bg-gradient-to-b from-white/15 via-white/[0.06] to-white/[0.02] hover:from-red-500/45 transition-all duration-300">
                                <div className="flex-1 flex flex-col h-full rounded-[calc(1.5rem-1px)] p-7 sm:p-8 bg-gradient-to-b from-[#110c0d]/95 via-[#0a090b]/96 to-[#060608]/98 backdrop-blur-2xl relative overflow-hidden">
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-400">
                                            <AlertTriangle size={18} />
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-red-400 font-semibold block">
                                                /// PROBLEM STATEMENT
                                            </span>
                                            <h3 className="text-xl font-black text-white">The Challenge</h3>
                                        </div>
                                    </div>

                                    <h4 className="text-lg font-bold text-gray-100 mb-3 leading-snug">
                                        {project.challenge.headline}
                                    </h4>
                                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-6">
                                        {project.challenge.summary}
                                    </p>

                                    {project.challenge.points && project.challenge.points.length > 0 && (
                                        <ul className="space-y-3.5 mt-auto pt-5 border-t border-white/[0.07]">
                                            {project.challenge.points.map((point, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-sm text-[#D1D5DB] leading-relaxed">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </CaseStudyReveal>

                        {/* Our Engineering Solution */}
                        <CaseStudyReveal delay={0.08} className="h-full">
                            <div className="h-full flex flex-col p-[1px] rounded-3xl bg-gradient-to-b from-red-500/60 via-orange-500/25 to-white/5 shadow-[0_20px_60px_rgba(220,38,38,0.12)] transition-all duration-300">
                                <div className="flex-1 flex flex-col h-full rounded-[calc(1.5rem-1px)] p-7 sm:p-8 bg-gradient-to-b from-[#160909]/95 via-[#0c090b]/96 to-[#060608]/98 backdrop-blur-2xl relative overflow-hidden">
                                    <div className="absolute -top-24 -right-24 w-56 h-56 bg-gradient-to-br from-red-600/20 to-orange-500/12 rounded-full blur-[90px] pointer-events-none" />
                                    <div className="relative z-10 flex items-center gap-3 mb-5">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600/25 to-orange-500/20 border border-orange-500/35 flex items-center justify-center text-orange-400">
                                            <Zap size={18} />
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange-400 font-semibold block">
                                                /// ENGINEERING BREAKTHROUGH
                                            </span>
                                            <h3 className="text-xl font-black text-white">Our Solution</h3>
                                        </div>
                                    </div>

                                    <h4 className="relative z-10 text-lg font-bold text-white mb-3 leading-snug">
                                        {project.solution.headline}
                                    </h4>
                                    <p className="relative z-10 text-sm sm:text-base text-[#D1D5DB] leading-relaxed mb-6">
                                        {project.solution.summary}
                                    </p>

                                    {project.solution.points && project.solution.points.length > 0 && (
                                        <ul className="relative z-10 space-y-3.5 mt-auto pt-5 border-t border-red-500/20">
                                            {project.solution.points.map((point, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-sm text-gray-100 leading-relaxed">
                                                    <span className="mt-0.5 w-5 h-5 rounded-md bg-gradient-to-br from-red-600/30 to-orange-500/20 border border-red-500/45 text-red-400 flex items-center justify-center shrink-0">
                                                        <Check size={12} strokeWidth={2.75} />
                                                    </span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </CaseStudyReveal>
                    </div>
                </section>

                {/* --- 4. KEY FEATURES & CAPABILITIES BENTO GRID --- */}
                {project.capabilities && project.capabilities.length > 0 && (
                    <section className="mb-20">
                        <CaseStudyReveal className="mb-12">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.12)] mb-4">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// System Capabilities
                                </span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-[1.05]">
                                KEY FEATURES &amp;{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                    CAPABILITIES
                                </span>
                            </h2>
                            <div className="mt-5 h-[2px] w-24 bg-gradient-to-r from-red-600 via-orange-500 to-transparent rounded-full" />
                        </CaseStudyReveal>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                            {project.capabilities.map((cap, idx) => (
                                <CaseStudyReveal key={`${project.id}-cap-${idx}`} delay={(idx % 3) * 0.07} className="h-full">
                                    <div className="group relative h-full p-[1px] rounded-2xl bg-gradient-to-b from-white/15 via-white/[0.06] to-white/[0.02] hover:from-red-500/55 hover:via-orange-500/20 hover:to-white/5 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_16px_45px_rgba(0,0,0,0.5)] hover:shadow-[0_22px_60px_rgba(220,38,38,0.16)]">
                                        <div className="relative h-full rounded-[calc(1rem-1px)] p-6 sm:p-7 bg-gradient-to-b from-[#0f0f13]/95 via-[#0a0a0d]/96 to-[#060608]/98 backdrop-blur-2xl flex flex-col overflow-hidden">
                                            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 group-hover:via-red-500/80 to-transparent transition-all duration-500" />
                                            <div className="flex items-center justify-between gap-3 mb-5">
                                                <span className="font-mono text-xs font-black tracking-widest text-red-400 bg-red-600/10 border border-red-500/25 px-3 py-1 rounded-lg">
                                                    0{idx + 1}
                                                </span>
                                                {cap.tag && (
                                                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400 group-hover:text-gray-200 transition-colors">
                                                        {cap.tag}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-red-50 transition-colors mb-2.5 leading-snug">
                                                {cap.title}
                                            </h3>
                                            <p className="text-sm text-[#A1A1AA] group-hover:text-[#D1D5DB] leading-relaxed flex-1 transition-colors">
                                                {cap.desc}
                                            </p>
                                        </div>
                                    </div>
                                </CaseStudyReveal>
                            ))}
                        </div>
                    </section>
                )}

                {/* --- 5. SYSTEM ARCHITECTURE & TECH STACK SHOWCASE --- */}
                {project.architectureStack && project.architectureStack.length > 0 && (
                    <section id="project-architecture" className="mb-20 scroll-mt-28">
                        <CaseStudyReveal className="mb-12">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_25px_rgba(220,38,38,0.12)] mb-4">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.9)]" />
                                <span className="text-red-400 font-mono text-[11px] tracking-[0.22em] uppercase font-semibold">
                                    /// Technical Stack
                                </span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-[1.05]">
                                ARCHITECTURE &amp;{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                    TECH STACK
                                </span>
                            </h2>
                            <div className="mt-5 h-[2px] w-24 bg-gradient-to-r from-red-600 via-orange-500 to-transparent rounded-full" />
                        </CaseStudyReveal>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                            {project.architectureStack.map((group, idx) => (
                                <CaseStudyReveal key={`${project.id}-layer-${idx}`} delay={idx * 0.08} className="h-full">
                                    <div className="group h-full rounded-2xl bg-gradient-to-b from-[#0e0e12]/90 to-[#070709]/95 border border-white/10 hover:border-red-500/45 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
                                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.07]">
                                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-red-400 font-bold">
                                                {group.layer}
                                            </span>
                                            <Code size={15} className="text-gray-500 group-hover:text-red-400 transition-colors" />
                                        </div>
                                        <div className="space-y-4 flex-1">
                                            {group.items.map((item, iIdx) => (
                                                <div
                                                    key={iIdx}
                                                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-red-500/35 transition-colors"
                                                >
                                                    <p className="text-sm font-mono font-bold text-white mb-1">{item.name}</p>
                                                    <p className="text-xs text-[#A1A1AA] leading-relaxed">{item.role}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CaseStudyReveal>
                            ))}
                        </div>
                    </section>
                )}

                {/* --- 6. BOTTOM CONVERSION CTA ("INITIATE SIMILAR BUILD") --- */}
                <CaseStudyReveal className="mb-20">
                    <div className="p-[1px] rounded-3xl bg-gradient-to-r from-red-500/50 via-orange-500/30 to-red-600/40 shadow-[0_24px_75px_rgba(220,38,38,0.16)]">
                        <div className="relative rounded-[calc(1.5rem-1px)] bg-gradient-to-r from-[#1a0707] via-[#0c0a0d] to-[#130808] p-8 sm:p-12 overflow-hidden text-center">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-red-400 to-transparent" />
                            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-red-600/20 rounded-full blur-[90px] pointer-events-none" />

                            <div className="relative z-10 max-w-2xl mx-auto">
                                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-red-400 mb-4">
                                    <Sparkles size={13} /> BUILD SOMETHING SIMILAR
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                                    Need an Architecture Like{' '}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
                                        {project.title}
                                    </span>
                                    ?
                                </h2>
                                <p className="text-sm sm:text-base text-[#D1D5DB] mb-8 leading-relaxed">
                                    Share your objectives with Callisto Software Solution&apos;s engineering team for an NDA-protected blueprint and guaranteed response in under 24 hours.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <button
                                        type="button"
                                        onClick={handleInitiateBuild}
                                        className="w-full sm:w-auto group/btn relative px-9 py-4 bg-gradient-to-r from-red-600 via-red-600 to-orange-600 hover:from-red-500 hover:via-red-600 hover:to-orange-500 text-white font-black tracking-[0.18em] text-xs sm:text-sm rounded-xl overflow-hidden shadow-[0_10px_35px_rgba(220,38,38,0.4)] hover:shadow-[0_16px_45px_rgba(220,38,38,0.6)] ring-1 ring-red-400/35 transition-all duration-300 active:scale-[0.98]"
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2.5">
                                            INITIATE SIMILAR BUILD
                                            <ArrowUpRight
                                                size={18}
                                                className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                            />
                                        </span>
                                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full ease-in-out pointer-events-none" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={onBack}
                                        className="w-full sm:w-auto px-7 py-4 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-gray-200 hover:text-white font-mono text-xs tracking-widest uppercase transition-all"
                                    >
                                        BACK TO FEATURED WORK
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </CaseStudyReveal>

                {/* --- 7. NEXT / RELATED PROJECTS NAVIGATION STRIP --- */}
                {relatedProjects.length > 0 && (
                    <section>
                        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                            <div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-400 font-semibold block mb-1.5">
                                    /// CONTINUE EXPLORING
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                                    Next Case Studies
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={onBack}
                                className="text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1.5"
                            >
                                View All Projects <ArrowUpRight size={14} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedProjects.map((rel) => {
                                const RelIcon = rel.icon;
                                return (
                                    <button
                                        key={rel.id}
                                        type="button"
                                        onClick={() => {
                                            if (typeof navigateTo === 'function') {
                                                navigateTo(`project-${rel.id}`);
                                            }
                                        }}
                                        className="group text-left rounded-2xl p-[1px] bg-gradient-to-b from-white/15 via-white/[0.06] to-white/[0.02] hover:from-red-500/60 hover:via-orange-500/25 hover:to-white/5 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_22px_55px_rgba(220,38,38,0.18)]"
                                    >
                                        <div className="h-full rounded-[calc(1rem-1px)] bg-[#0a0a0d] overflow-hidden flex flex-col">
                                            <div className="relative h-40 overflow-hidden">
                                                <img
                                                    src={rel.images[0]}
                                                    alt={rel.title}
                                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/40 to-transparent" />
                                                <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-red-400">
                                                    <RelIcon size={16} />
                                                </div>
                                                <span className="absolute top-3 right-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-red-500/35 text-orange-300">
                                                    {rel.category}
                                                </span>
                                            </div>
                                            <div className="p-5 flex-1 flex flex-col">
                                                <h3 className="text-lg font-black text-white group-hover:text-red-50 transition-colors mb-1.5">
                                                    {rel.title}
                                                </h3>
                                                <p className="text-xs sm:text-sm text-[#A1A1AA] line-clamp-2 leading-relaxed mb-4 flex-1">
                                                    {rel.summary}
                                                </p>
                                                <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] text-xs font-mono uppercase tracking-wider text-gray-400 group-hover:text-red-400 transition-colors">
                                                    <span>View Case Study</span>
                                                    <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                )}
            </main>

            <Footer navigateTo={navigateTo} />
        </div>
    );
};

export default ProjectDetail;
