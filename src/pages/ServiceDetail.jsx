import React, { useState, useEffect, useRef } from 'react';
import {
    ArrowLeft,
    ArrowUpRight,
    Activity,
    AlertCircle,
    Box,
    Building2,
    Check,
    CheckCircle2,
    ChevronDown,
    Clock,
    Code,
    Copy,
    Cpu,
    GitBranch,
    Globe,
    Layers,
    Lock,
    Mail,
    Quote,
    Send,
    ShieldCheck,
    Sparkles,
    Star,
    Terminal,
    User,
    Wifi,
    X,
    Zap,
} from 'lucide-react';
import {
    motion,
    AnimatePresence,
    useScroll,
    useSpring,
    useMotionValue,
    useMotionTemplate,
    useTransform,
} from 'framer-motion';
import { ParticleBackground } from '../components/Shared';
import Footer from '../components/Footer';
import { LoadingScreen } from '../components/PageComponents';
import { coreServices, getServiceById } from '../data/services';
import { validateNewsletterEmail } from '../utils/emailValidation';

// --- UTILITY: SUBTLE CRT SCANLINE & ARCHITECTURAL GRID ---
const AmbientAtmosphere = () => (
    <>
        <div
            className="fixed inset-0 pointer-events-none z-[1] opacity-25"
            style={{
                backgroundImage: `
                    linear-gradient(to right, rgba(220, 38, 38, 0.08) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(220, 38, 38, 0.08) 1px, transparent 1px)
                `,
                backgroundSize: '64px 64px',
                maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 35%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 35%, transparent 100%)',
            }}
        />
        <div className="fixed inset-0 pointer-events-none z-[40] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.08)_50%),linear-gradient(90deg,rgba(255,0,0,0.025),rgba(0,255,0,0.008),rgba(0,0,255,0.025))] bg-[length:100%_3px,3px_100%] opacity-20 mix-blend-overlay" />
    </>
);

// --- UTILITY: SCRAMBLE TEXT EFFECT ---
const ScrambleText = ({ text, className }) => {
    const [display, setDisplay] = useState(text);
    const intervalRef = useRef(null);
    const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?/';

    const runScramble = (targetText) => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        let iterations = 0;
        intervalRef.current = setInterval(() => {
            setDisplay(
                targetText
                    .split('')
                    .map((letter, index) => {
                        if (letter === ' ') return ' ';
                        if (index < iterations) return targetText[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('')
            );
            if (iterations >= targetText.length) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
                setDisplay(targetText);
            }
            iterations += 0.5;
        }, 25);
    };

    useEffect(() => {
        runScramble(text);
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [text]);

    return (
        <span onMouseEnter={() => runScramble(text)} className={className}>
            {display}
        </span>
    );
};

// --- UTILITY: SAFE TYPEWRITER CODE EFFECT ---
const TypewriterCode = ({ code }) => {
    const [charCount, setCharCount] = useState(0);

    useEffect(() => {
        if (!code) return undefined;

        let current = 0;
        const interval = setInterval(() => {
            current += 2;
            if (current >= code.length) {
                setCharCount(code.length);
                clearInterval(interval);
            } else {
                setCharCount(current);
            }
        }, 16);

        return () => clearInterval(interval);
    }, [code]);

    return (
        <span>
            {code.slice(0, charCount)}
            <span className="animate-pulse text-red-500">_</span>
        </span>
    );
};

// --- UTILITY: SAFE ANIMATED COUNTER FOR METRICS ---
const AnimatedCounter = ({ value, duration = 1200 }) => {
    const [display, setDisplay] = useState(value);

    useEffect(() => {
        const match = String(value).match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
        // Non-numeric or compound labels (e.g. "24/7", "AES-256", "OWASP L3", "Real-time") render directly
        if (!match || String(value).includes('/') || String(value).includes('-')) {
            return undefined;
        }

        const [, prefix, numericPart, suffix] = match;
        const target = parseFloat(numericPart);
        if (!Number.isFinite(target) || target === 0) {
            return undefined;
        }

        const decimals = numericPart.includes('.') ? numericPart.split('.')[1].length : 0;
        const startTime = performance.now();
        let rafId = null;

        const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
            setDisplay(`${prefix}${formatted}${suffix}`);
            if (progress < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                setDisplay(value);
            }
        };

        rafId = requestAnimationFrame(tick);
        return () => {
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [value, duration]);

    return <span>{display}</span>;
};

// --- UTILITY: SUBTLE 3D TILT CARD ---
const TiltCard = ({ children, className }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [6, -6]);
    const rotateY = useTransform(x, [-100, 100], [-6, 6]);

    function handleMouseMove(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const xPct = (event.clientX - rect.left) / rect.width - 0.5;
        const yPct = (event.clientY - rect.top) / rect.height - 0.5;
        x.set(xPct * 160);
        y.set(yPct * 160);
    }

    return (
        <motion.div
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                x.set(0);
                y.set(0);
            }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// --- ANIMATION VARIANTS ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: 'spring', stiffness: 70, damping: 20 },
    },
};

// --- FAQ ACCORDION ITEM ---
const FAQItem = ({ index, question, answer }) => {
    const [isOpen, setIsOpen] = useState(index === 0);

    return (
        <div className="border-b border-white/10 last:border-0">
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
            >
                <div className="flex items-start sm:items-center gap-4">
                    <span className="font-mono text-xs text-red-500/80 bg-red-600/10 border border-red-500/20 px-2.5 py-1 rounded-md shrink-0 mt-0.5 sm:mt-0">
                        0{index + 1}
                    </span>
                    <span className="text-base sm:text-lg font-semibold text-gray-100 group-hover:text-red-400 transition-colors">
                        {question}
                    </span>
                </div>
                <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen
                        ? 'bg-red-600/20 border-red-500/50 text-red-400 rotate-180'
                        : 'bg-white/5 border-white/10 text-gray-400 group-hover:border-red-500/40 group-hover:text-white'
                        }`}
                >
                    <ChevronDown size={16} />
                </div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-sm sm:text-base text-gray-400 leading-relaxed pl-4 sm:pl-14 pr-2 border-l-2 border-red-600/30 ml-2 sm:ml-4">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const ServiceDetail = ({ serviceId, onBack, navigateTo }) => {
    const service = getServiceById(serviceId);
    const ServiceIcon = service.icon;
    const servicesList = coreServices.map((s) => s.title);

    const [loading, setLoading] = useState(true);
    const [copiedCode, setCopiedCode] = useState(false);
    const [showDeployAlert, setShowDeployAlert] = useState(false);
    const [showDeployModal, setShowDeployModal] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [status, setStatus] = useState(''); // 'loading' | 'success' | 'error' | ''
    const [errorMessage, setErrorMessage] = useState('');
    const [prevServiceId, setPrevServiceId] = useState(serviceId);
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        service: service.title,
        message: '',
    });

    const copyTimerRef = useRef(null);
    const alertTimeoutRef = useRef(null);
    const closeTimeoutRef = useRef(null);

    // Reset view-local state cleanly when switching between services without remounting
    if (prevServiceId !== serviceId) {
        setPrevServiceId(serviceId);
        setCopiedCode(false);
        setShowDeployModal(false);
        setShowConfirm(false);
        setStatus('');
        setErrorMessage('');
        setFormData((prev) => ({ ...prev, service: service.title }));
    }

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Subtle background parallax
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 180]);

    // Interactive cursor spotlight
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const spotlightBackground = useMotionTemplate`radial-gradient(650px circle at ${mouseX}px ${mouseY}px, rgba(220, 38, 38, 0.08), transparent 45%)`;

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    // Initial boot screen once on mount
    useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    // Smooth scroll-to-top when switching services
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [serviceId]);

    // Split title so the final word gets the signature red/orange gradient accent
    const titleWords = service.title.split(' ');
    const titleLead = titleWords.slice(0, -1).join(' ');
    const titleAccent = titleWords[titleWords.length - 1];

    useEffect(() => {
        document.body.style.overflow = showDeployModal ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showDeployModal]);

    useEffect(() => {
        return () => {
            if (alertTimeoutRef.current) clearTimeout(alertTimeoutRef.current);
            if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
            if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        };
    }, []);

    const handleCopyCode = async () => {
        try {
            await navigator.clipboard.writeText(service.codeSnippet);
            setCopiedCode(true);
            if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
            copyTimerRef.current = setTimeout(() => setCopiedCode(false), 2000);
        } catch {
            // Clipboard may be unavailable in restricted contexts
        }
    };

    const handleScrollToCapabilities = () => {
        const el = document.getElementById('capabilities');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleInitiateDeploy = () => {
        if (showDeployAlert || showDeployModal) return;

        setFormData((prev) => ({ ...prev, service: service.title }));
        setStatus('');
        setErrorMessage('');
        setShowDeployAlert(true);

        alertTimeoutRef.current = setTimeout(() => {
            setShowDeployAlert(false);
            setShowDeployModal(true);
        }, 1600);
    };

    const handleCloseModal = () => {
        setShowDeployModal(false);
        setShowConfirm(false);
        setStatus('');
        setErrorMessage('');
    };

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.service.trim() ||
            !formData.message.trim()
        ) {
            setStatus('error');
            setErrorMessage('Please fill in all required fields.');
            return;
        }

        const emailCheck = validateNewsletterEmail(formData.email);
        if (!emailCheck.valid) {
            setStatus('error');
            setErrorMessage(emailCheck.message);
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
                    source: 'service_detail',
                    service_or_project: formData.service,
                    metadata: {
                        serviceId: service.id,
                        pageServiceTitle: service.title,
                        protocolCode: service.protocolCode || null,
                    },
                }),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({
                    name: '',
                    company: '',
                    email: '',
                    service: service.title,
                    message: '',
                });
                closeTimeoutRef.current = setTimeout(() => {
                    setStatus('');
                    setShowDeployModal(false);
                }, 3000);
            } else {
                const errData = await response.json().catch(() => null);
                throw new Error(errData?.message || 'Transmission failed');
            }
        } catch (err) {
            setStatus('error');
            setErrorMessage(
                err?.message && err.message !== 'Transmission failed'
                    ? err.message
                    : 'Deployment transmission failed. Please verify connection and retry.'
            );
        }
    };

    if (loading) {
        return <LoadingScreen title="CALLISTO" subtitle="SERVICES INITIALIZING..." />;
    }

    const capabilitiesGridCols =
        service.capabilities && service.capabilities.length >= 6
            ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
            : 'grid-cols-1 md:grid-cols-2';

    return (
        <div
            className="min-h-screen bg-[#050505] text-white pt-24 relative overflow-x-hidden font-sans group/spotlight md:cursor-none"
            onMouseMove={handleMouseMove}
        >
            <AmbientAtmosphere />

            {/* Ambient Brand Glow Orbs */}
            <div className="fixed -top-40 right-[-10%] w-[520px] h-[520px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none z-0" />
            <div className="fixed top-[45%] -left-40 w-[480px] h-[480px] bg-orange-600/[0.06] rounded-full blur-[160px] pointer-events-none z-0" />

            {/* --- DEPLOYMENT NOTIFICATION TOAST ALERT --- */}
            <AnimatePresence>
                {showDeployAlert && (
                    <motion.div
                        initial={{ opacity: 0, x: 60, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 60, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="fixed top-6 right-6 z-[160] bg-[#0a0a0a]/95 backdrop-blur-2xl border border-red-500/40 p-5 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.35)] w-[92%] max-w-sm overflow-hidden"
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
                                        PROTOCOL ENGAGED
                                    </span>
                                </div>
                                <h4 className="text-white font-black text-sm tracking-wide uppercase truncate">
                                    DEPLOYMENT INITIALIZED
                                </h4>
                                <p className="text-gray-400 text-xs font-mono mt-0.5 truncate">
                                    Opening manifest for{' '}
                                    <span className="text-red-400 font-semibold">{service.title}</span>...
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

            {/* --- SERVICE DEPLOYMENT POPUP MODAL --- */}
            <AnimatePresence>
                {showDeployModal && (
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
                            className="bg-[#0a0a0a]/95 backdrop-blur-2xl border border-red-500/20 p-6 md:p-10 rounded-[2rem] shadow-[0_0_80px_rgba(220,38,38,0.25)] relative overflow-hidden w-full max-w-2xl my-8 group/modal"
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
                                            /// DEPLOYMENT MANIFEST // SECURE TRANSMISSION
                                        </span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight flex items-center gap-2.5 flex-wrap">
                                        DEPLOY{' '}
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600">
                                            {service.title}
                                        </span>
                                    </h3>
                                    <p className="text-gray-400 text-xs font-mono mt-1">
                                        Configure project scope, technical specifications, and delivery target.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    aria-label="Close deployment modal"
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
                                        className="absolute inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/98 backdrop-blur-xl rounded-[2rem] p-6"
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
                                                Verify your contact email address. Our engineering team will dispatch the deployment proposal here:
                                                <br />
                                                <span className="text-red-400 font-mono font-bold text-sm bg-red-950/60 border border-red-500/40 px-3.5 py-1.5 rounded-lg inline-block mt-3 tracking-wide break-all shadow-inner">
                                                    {formData.email}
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
                                                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.5)] font-sans text-xs tracking-wider flex items-center gap-2"
                                                >
                                                    <Send size={14} /> AUTHORIZE & TRANSMIT
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Deployment Form */}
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
                                            <Terminal size={15} className="text-red-500" /> Target Service
                                        </label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/50 transition-all font-sans text-sm appearance-none cursor-pointer"
                                        >
                                            <option value={service.title} className="bg-[#0a0a0a] text-white">
                                                {service.title} (Selected)
                                            </option>
                                            {servicesList
                                                .filter((s) => s !== service.title)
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
                                            <Code size={15} className="text-red-500" /> Deployment Specifications & Goals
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
                                        placeholder="Outline your technical requirements, cloud/infrastructure goals, expected user volume, and desired timeline..."
                                    />
                                </div>

                                {status === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3.5 bg-red-950/40 border border-red-500/40 rounded-xl text-red-400 text-xs font-mono flex items-center gap-3 shadow-inner"
                                    >
                                        <AlertCircle size={16} className="text-red-500 shrink-0" />
                                        <span>ERROR: {errorMessage}</span>
                                    </motion.div>
                                )}

                                {status === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-green-950/40 border border-green-500/40 rounded-xl text-green-400 text-xs font-mono flex items-center gap-3 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                                    >
                                        <CheckCircle2 size={18} className="text-green-500 shrink-0 animate-bounce" />
                                        <div>
                                            <p className="font-bold uppercase tracking-wider">DEPLOYMENT MANIFEST TRANSMITTED</p>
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
                                        className={`w-full group relative px-10 py-4 bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white font-black tracking-widest text-sm rounded-xl overflow-hidden transition-all shadow-[0_0_30px_rgba(220,38,38,0.35)] hover:shadow-[0_0_50px_rgba(220,38,38,0.6)] ring-1 ring-red-500/40 hover:ring-red-400 ${status === 'loading' ? 'opacity-75 cursor-wait' : ''
                                            }`}
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-3">
                                            {status === 'loading' ? (
                                                <>
                                                    <Cpu size={18} className="animate-spin text-white" />
                                                    TRANSMITTING MANIFEST...
                                                </>
                                            ) : (
                                                <>
                                                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                                                    TRANSMIT DEPLOYMENT MANIFEST
                                                </>
                                            )}
                                        </span>
                                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full ease-in-out" />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* SPOTLIGHT, SCROLL PROGRESS & PARTICLES */}
            <motion.div
                className="pointer-events-none fixed -inset-px opacity-0 transition duration-300 group-hover/spotlight:opacity-100 z-10"
                style={{ background: spotlightBackground }}
            />
            <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-orange-500 z-[100] origin-left" style={{ scaleX }} />
            <ParticleBackground />

            {/* PARALLAX WIREFRAME SHAPES */}
            <motion.div style={{ y: y1 }} className="fixed top-24 right-8 opacity-[0.07] pointer-events-none z-0">
                <Box size={220} strokeWidth={0.5} className="text-red-600 animate-[spin_24s_linear_infinite]" />
            </motion.div>
            <motion.div style={{ y: y2 }} className="fixed bottom-32 left-8 opacity-[0.04] pointer-events-none z-0">
                <Globe size={320} strokeWidth={0.5} className="text-gray-400 animate-[spin_36s_linear_infinite_reverse]" />
            </motion.div>

            {/* --- FIXED GLASSMORPHIC TOP HEADER --- */}
            <div className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 py-4 flex justify-between items-center pointer-events-none">
                <button
                    type="button"
                    onClick={onBack}
                    className="pointer-events-auto flex items-center gap-2.5 bg-neutral-900/80 backdrop-blur-xl pl-2 pr-5 py-2 rounded-full border border-white/10 hover:border-red-500/40 transition-colors shadow-2xl text-left"
                >
                    <div className="relative flex items-center justify-center w-12 h-12 flex-shrink-0">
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
                        <div className="relative w-8 h-8 bg-black rounded-full border border-red-500/50 shadow-[0_0_15px_rgba(220,38,38,0.5)] overflow-hidden flex items-center justify-center">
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
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                        </span>
                        <span className="text-[10px] font-mono text-green-400 font-bold tracking-widest">SYSTEM ONLINE</span>
                        <Wifi size={13} className="text-gray-500" />
                    </div>
                    <button
                        type="button"
                        onClick={handleInitiateDeploy}
                        className="px-4 py-2.5 rounded-full bg-red-600/90 hover:bg-red-600 text-white text-[11px] font-mono font-bold tracking-widest uppercase border border-red-400/40 shadow-[0_0_20px_rgba(220,38,38,0.35)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] transition-all flex items-center gap-1.5"
                    >
                        DEPLOY <ArrowUpRight size={13} />
                    </button>
                </div>
            </div>

            {/* --- MAIN CONTENT CONTAINER --- */}
            <motion.main
                key={service.id}
                className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 relative z-20 mt-10 sm:mt-14"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* TOP NAVIGATION & BREADCRUMB */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-wrap items-center justify-between gap-4 mb-10"
                >
                    <button
                        type="button"
                        onClick={onBack}
                        className="relative flex items-center gap-2 text-gray-300 transition-colors group font-mono text-xs sm:text-sm border border-white/10 px-4 py-2.5 rounded-xl bg-neutral-950/70 backdrop-blur-md overflow-hidden hover:text-white hover:border-red-500/40"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                        <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform relative z-10 text-red-500" />
                        <span className="relative z-10 tracking-wider">RETURN_HOME</span>
                    </button>

                    <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-gray-500 bg-white/[0.03] border border-white/10 px-3.5 py-2 rounded-xl backdrop-blur-md">
                        <span className="text-gray-400">SOLUTIONS</span>
                        <span className="text-red-500">/</span>
                        <span className="text-red-400 font-semibold">{service.protocolCode || service.id}</span>
                    </div>
                </motion.div>

                {/* --- HERO SECTION --- */}
                <section className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
                    {/* Hero Left */}
                    <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
                        <div className="inline-flex flex-wrap items-center gap-3">
                            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-500/30 shadow-[0_0_25px_rgba(220,38,38,0.18)]">
                                <span className="p-1 bg-red-600 rounded-full text-white">
                                    <ServiceIcon size={13} />
                                </span>
                                <ScrambleText
                                    text={`/// ${service.category || service.id}`}
                                    className="text-red-400 font-mono text-[11px] tracking-[0.2em] uppercase font-semibold"
                                />
                            </div>
                            <span className="text-[11px] font-mono text-gray-500 uppercase tracking-widest hidden sm:inline">
                                ENTERPRISE READY
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black uppercase tracking-tight leading-[1.03] text-white">
                            {titleLead && <span className="mr-3">{titleLead}</span>}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-red-600">
                                {titleAccent}
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-200 font-medium leading-relaxed max-w-2xl">
                            {service.tagline || service.desc}
                        </p>

                        <div className="relative pl-5 border-l-2 border-red-600/70 bg-white/[0.02] rounded-r-2xl py-4 pr-5 border-y border-r border-white/5 backdrop-blur-sm">
                            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                                {service.overview || service.desc}
                            </p>
                        </div>

                        {/* Hero Action Row */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                            <button
                                type="button"
                                onClick={handleInitiateDeploy}
                                className="group/hero relative px-7 py-4 bg-gradient-to-r from-red-600 via-red-600 to-red-800 text-white font-black tracking-widest text-xs sm:text-sm rounded-xl overflow-hidden shadow-[0_0_30px_rgba(220,38,38,0.35)] hover:shadow-[0_0_45px_rgba(220,38,38,0.6)] transition-all ring-1 ring-red-500/50 active:scale-[0.98]"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2.5">
                                    <Sparkles size={16} />
                                    {service.ctaLabel || 'INITIATE DEPLOYMENT'}
                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover/hero:translate-x-0.5 group-hover/hero:-translate-y-0.5"
                                    />
                                </span>
                                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/hero:translate-x-full ease-in-out" />
                            </button>

                            <button
                                type="button"
                                onClick={handleScrollToCapabilities}
                                className="px-6 py-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-red-500/40 text-gray-200 hover:text-white font-mono text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2"
                            >
                                <Layers size={15} className="text-red-500" />
                                EXPLORE CAPABILITIES
                            </button>
                        </div>
                    </motion.div>

                    {/* Hero Right: Elevated Architecture Code Terminal */}
                    <motion.div variants={itemVariants} className="lg:col-span-5">
                        <div className="relative rounded-2xl bg-[#0a0a0c]/90 backdrop-blur-2xl border border-white/10 hover:border-red-500/35 transition-colors duration-500 overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.75)] group">
                            {/* Subtle top red hairline */}
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-80" />
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-600/15 rounded-full blur-[70px] pointer-events-none group-hover:bg-red-600/25 transition-colors duration-500" />

                            {/* Terminal Header Bar */}
                            <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/90" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
                                    <span className="ml-2 text-[11px] font-mono text-gray-400">
                                        {service.codeFilename || 'module_config.js'}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCopyCode}
                                    className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 rounded-md transition-colors"
                                >
                                    {copiedCode ? (
                                        <>
                                            <Check size={12} className="text-emerald-400" /> COPIED
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={12} /> COPY
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Code Viewport */}
                            <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed text-gray-300 overflow-x-auto min-h-[220px]">
                                <pre className="whitespace-pre-wrap break-words">
                                    <code>
                                        <span className="text-gray-500">{`// Callisto Enterprise Architecture Spec`}</span>
                                        {'\n'}
                                        <span className="text-red-400">module</span>{' '}
                                        <span className="text-amber-300">
                                            {service.id.replace(/-/g, '_').toUpperCase()}_CORE
                                        </span>
                                        {'\n\n'}
                                        <TypewriterCode key={service.id} code={service.codeSnippet} />
                                    </code>
                                </pre>
                            </div>

                            {/* Terminal Telemetry Footer */}
                            <div className="px-4 py-3 bg-black/50 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-gray-500">
                                <span className="flex items-center gap-1.5 text-emerald-400/90">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    PRODUCTION_SPEC // VERIFIED
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Lock size={11} className="text-red-500/80" />
                                    ZERO-TRUST READY
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* --- PERFORMANCE & RELIABILITY METRICS STRIP --- */}
                {service.stats && service.stats.length > 0 && (
                    <motion.section variants={itemVariants} className="mb-20">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                            {service.stats.map((stat, idx) => (
                                <TiltCard
                                    key={idx}
                                    className="relative bg-neutral-950/70 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-red-500/45 transition-all duration-300 group overflow-hidden shadow-lg"
                                >
                                    <div className="absolute -right-8 -top-8 w-24 h-24 bg-red-600/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-[11px] font-mono uppercase tracking-widest text-gray-400 group-hover:text-red-400 transition-colors">
                                            {stat.label}
                                        </span>
                                        <Activity size={15} className="text-red-500/50 group-hover:text-red-500 transition-colors" />
                                    </div>
                                    <p className="text-2xl sm:text-3xl lg:text-4xl font-mono font-black text-white tracking-tight">
                                        <AnimatedCounter key={`${service.id}-stat-${idx}`} value={stat.val} />
                                    </p>
                                    {stat.detail && (
                                        <p className="text-xs text-gray-500 mt-2 font-sans">{stat.detail}</p>
                                    )}
                                </TiltCard>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* --- CORE CAPABILITIES & SUB-SERVICES BENTO MATRIX --- */}
                {service.capabilities && service.capabilities.length > 0 && (
                    <motion.section
                        id="capabilities"
                        variants={itemVariants}
                        className="mb-20 scroll-mt-28"
                    >
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="text-red-500 font-mono text-xs tracking-[0.25em] uppercase block mb-2">
                                    /// SYSTEM CAPABILITIES
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                                    Core Capabilities & Sub-Services
                                </h2>
                            </div>
                            <p className="text-sm text-gray-400 max-w-md">
                                Modular engineering capabilities tailored to your architecture, security, and operational growth targets.
                            </p>
                        </div>

                        <div className={`grid ${capabilitiesGridCols} gap-5`}>
                            {service.capabilities.map((cap, idx) => {
                                const CapIcon = cap.icon || Layers;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: '-40px' }}
                                        transition={{ duration: 0.4, delay: idx * 0.06 }}
                                        className="group relative bg-gradient-to-b from-neutral-900/80 to-neutral-950/90 backdrop-blur-xl border border-white/10 hover:border-red-500/45 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(220,38,38,0.12)] flex flex-col overflow-hidden"
                                    >
                                        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/0 group-hover:via-red-500/70 to-transparent transition-all duration-500" />
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-500/25 flex items-center justify-center text-red-500 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-all duration-300">
                                                <CapIcon size={20} strokeWidth={1.75} />
                                            </div>
                                            <span className="font-mono text-xs text-gray-600 group-hover:text-red-400/80 transition-colors">
                                                0{idx + 1}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-red-100 transition-colors">
                                            {cap.title}
                                        </h3>
                                        <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
                                            {cap.desc}
                                        </p>

                                        {cap.tags && cap.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                                                {cap.tags.map((tag, tIdx) => (
                                                    <span
                                                        key={tIdx}
                                                        className="text-[11px] font-mono text-gray-300 bg-white/[0.04] border border-white/10 group-hover:border-red-500/25 px-2.5 py-1 rounded-md transition-colors"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.section>
                )}

                {/* --- DEEP-DIVE TWO-COLUMN ARCHITECTURE & EXECUTION --- */}
                <section className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
                    {/* LEFT COLUMN: Deliverables, Advantages, Tech Stack */}
                    <div className="lg:col-span-7 space-y-14">
                        {/* Key Deliverables */}
                        {service.deliverables && service.deliverables.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.45 }}
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="w-1.5 h-7 bg-red-600 rounded-full" />
                                    <div>
                                        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-400 block">
                                            /// TANGIBLE OUTPUTS
                                        </span>
                                        <h2 className="text-2xl font-black text-white">Key Deliverables</h2>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {service.deliverables.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 hover:border-red-500/40 hover:bg-white/[0.04] transition-all duration-300 group flex items-start gap-3.5"
                                        >
                                            <div className="mt-0.5 w-7 h-7 rounded-lg bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                                <Check size={14} strokeWidth={2.75} />
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                                                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Strategic Advantages */}
                        {service.advantages && service.advantages.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.45 }}
                            >
                                <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
                                    <Star size={18} className="text-red-500" fill="currentColor" />
                                    Strategic Advantages
                                </h2>
                                <div className="grid sm:grid-cols-3 gap-4">
                                    {service.advantages.map((adv, idx) => {
                                        const AdvIcon = adv.icon || ShieldCheck;
                                        return (
                                            <TiltCard
                                                key={idx}
                                                className="bg-gradient-to-br from-neutral-900/90 to-neutral-950 border border-white/10 hover:border-red-500/40 p-5 rounded-2xl transition-all group"
                                            >
                                                <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500 mb-4 group-hover:scale-110 transition-transform">
                                                    <AdvIcon size={20} />
                                                </div>
                                                <h3 className="font-bold text-white text-sm mb-1.5">{adv.title}</h3>
                                                <p className="text-xs text-gray-400 leading-relaxed">{adv.desc}</p>
                                            </TiltCard>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}

                        {/* Full Technology Stack */}
                        {service.tech && service.tech.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.45 }}
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <span className="w-1.5 h-7 bg-red-600 rounded-full" />
                                        <div>
                                            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-400 block">
                                                /// ENGINEERING ECOSYSTEM
                                            </span>
                                            <h2 className="text-2xl font-black text-white">Technology Stack</h2>
                                        </div>
                                    </div>
                                    <span className="text-[11px] font-mono text-gray-500 hidden sm:inline">
                                        {service.tech.length} CORE TECHNOLOGIES
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {service.tech.map((item, idx) => {
                                        const techName = typeof item === 'string' ? item : item.name;
                                        const techCategory = typeof item === 'string' ? 'Core' : item.category;
                                        return (
                                            <div
                                                key={idx}
                                                className="relative bg-neutral-900/75 border border-white/10 hover:border-red-500/50 p-3.5 rounded-xl flex items-center gap-3 overflow-hidden group transition-all duration-300"
                                            >
                                                <motion.div
                                                    className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(220,38,38,0.09),transparent)] pointer-events-none"
                                                    initial={{ x: '-100%' }}
                                                    animate={{ x: '100%' }}
                                                    transition={{
                                                        duration: 3.5,
                                                        repeat: Infinity,
                                                        ease: 'linear',
                                                        delay: idx * 0.25,
                                                    }}
                                                />
                                                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:border-red-500/40 group-hover:bg-red-600/15 flex items-center justify-center shrink-0 relative z-10 transition-colors">
                                                    <Code size={14} className="text-gray-400 group-hover:text-red-400 transition-colors" />
                                                </div>
                                                <div className="min-w-0 relative z-10">
                                                    <p className="text-xs sm:text-sm font-mono font-semibold text-gray-200 group-hover:text-white truncate transition-colors">
                                                        {techName}
                                                    </p>
                                                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider truncate">
                                                        {techCategory}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* RIGHT COLUMN (Sticky): Deploy CTA, Roadmap, Client Impact */}
                    <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                        {/* Primary Deployment Command Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45 }}
                            className="relative bg-gradient-to-b from-[#170707]/90 via-[#0d0a0a]/95 to-[#08080a] border border-red-500/30 p-7 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(220,38,38,0.16)]"
                        >
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                            <div className="absolute -right-12 -top-12 w-44 h-44 bg-red-600/20 rounded-full blur-[65px] animate-pulse pointer-events-none" />

                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-red-400 bg-red-600/15 border border-red-500/30 px-3 py-1 rounded-full mb-4">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                                    READY FOR DEPLOYMENT
                                </div>

                                <h3 className="text-2xl font-black text-white mb-2">Initialize Project</h3>
                                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                                    Launch a dedicated <span className="text-white font-medium">{service.title}</span> architecture tailored for your business scale.
                                </p>

                                <div className="grid grid-cols-2 gap-2.5 mb-6 text-[11px] font-mono text-gray-300">
                                    <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-lg px-3 py-2">
                                        <Clock size={13} className="text-red-500 shrink-0" />
                                        <span>&lt;24h Blueprint</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-lg px-3 py-2">
                                        <ShieldCheck size={13} className="text-red-500 shrink-0" />
                                        <span>NDA Protected</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleInitiateDeploy}
                                    className="group/btn relative w-full py-4 bg-gradient-to-r from-red-600 via-red-600 to-red-800 text-white font-black tracking-widest text-sm rounded-xl overflow-hidden shadow-lg shadow-red-600/30 hover:shadow-red-600/60 transition-all duration-300 ring-1 ring-red-500/50 hover:ring-red-400 active:scale-[0.98]"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        DEPLOY NOW
                                        <ArrowUpRight
                                            size={18}
                                            className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                                        />
                                    </span>
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full ease-in-out" />
                                </button>
                            </div>
                        </motion.div>

                        {/* Execution Roadmap */}
                        {service.roadmap && service.roadmap.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: 0.08 }}
                                className="bg-neutral-950/75 border border-white/10 p-6 sm:p-7 rounded-3xl backdrop-blur-xl"
                            >
                                <h4 className="text-base font-bold mb-6 flex items-center gap-2.5 text-white">
                                    <GitBranch size={17} className="text-red-500" /> Execution Roadmap
                                </h4>
                                <div className="space-y-6 relative">
                                    <div className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-white/10 overflow-hidden rounded-full">
                                        <motion.div
                                            className="w-full bg-gradient-to-b from-red-500 to-orange-500 origin-top"
                                            style={{ height: '100%', scaleY: scrollYProgress }}
                                        />
                                    </div>
                                    {service.roadmap.map((phase, idx) => (
                                        <div key={idx} className="relative flex gap-4 group">
                                            <div className="w-6 h-6 rounded-full bg-[#050505] border-2 border-white/20 group-hover:border-red-500 z-10 flex items-center justify-center transition-colors shrink-0 mt-0.5">
                                                <motion.div
                                                    className="w-1.5 h-1.5 rounded-full bg-red-500/70 group-hover:bg-red-400"
                                                    animate={{ scale: [1, 1.4, 1] }}
                                                    transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.3 }}
                                                />
                                            </div>
                                            <div>
                                                <span className="text-[10px] font-mono text-red-400 tracking-widest uppercase block mb-0.5">
                                                    PHASE {phase.step}
                                                </span>
                                                <h5 className="font-bold text-sm text-white group-hover:text-red-300 transition-colors">
                                                    {phase.title}
                                                </h5>
                                                <p className="text-xs text-gray-400 leading-relaxed mt-0.5">{phase.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Client Impact Card */}
                        {service.clientQuote && (
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: 0.14 }}
                                className="bg-gradient-to-br from-neutral-900/90 to-black border border-white/10 p-6 sm:p-7 rounded-3xl relative overflow-hidden"
                            >
                                <div className="absolute top-4 right-5 text-red-600/15 pointer-events-none">
                                    <Quote size={48} />
                                </div>
                                <span className="text-[11px] font-mono font-bold text-red-500 uppercase tracking-[0.2em] block mb-3">
                                    CLIENT IMPACT
                                </span>
                                <p className="text-base text-gray-200 italic mb-5 leading-relaxed relative z-10">
                                    &ldquo;{service.clientQuote}&rdquo;
                                </p>
                                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                                        <Check size={14} className="text-emerald-400" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-semibold text-white block">Verified Partner</span>
                                        {service.clientRole && (
                                            <span className="text-[11px] text-gray-500 font-mono">{service.clientRole}</span>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </aside>
                </section>

                {/* --- COMMON INQUIRIES (FAQ) --- */}
                {service.faqs && service.faqs.length > 0 && (
                    <motion.section
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.45 }}
                        className="mb-20"
                    >
                        <div className="bg-neutral-950/70 border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-72 h-72 bg-red-600/[0.07] rounded-full blur-[110px] pointer-events-none" />
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                                <div className="flex items-center gap-4">
                                    <span className="w-1.5 h-10 bg-red-600 rounded-full" />
                                    <div>
                                        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-400 block">
                                            /// KNOWLEDGE BASE
                                        </span>
                                        <h2 className="text-2xl sm:text-3xl font-black text-white">Common Inquiries</h2>
                                    </div>
                                </div>
                                <span className="text-xs font-mono text-gray-500">
                                    {service.faqs.length} TECHNICAL ANSWERS
                                </span>
                            </div>

                            <div className="divide-y divide-white/10">
                                {service.faqs.map((faq, i) => (
                                    <FAQItem key={`${service.id}-faq-${i}`} index={i} question={faq.q} answer={faq.a} />
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}

                {/* --- CLOSING CONVERSION BANNER --- */}
                <motion.section
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="relative rounded-3xl bg-gradient-to-r from-[#1a0606] via-[#0c0a0c] to-[#120707] border border-red-500/25 p-8 sm:p-12 overflow-hidden text-center shadow-[0_20px_70px_rgba(220,38,38,0.12)]"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                    <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-red-600/15 rounded-full blur-[90px] pointer-events-none" />

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-red-400 mb-4">
                            <Sparkles size={13} /> START YOUR DEPLOYMENT
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                            Ready to Architect Your{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
                                {service.title}
                            </span>
                            ?
                        </h2>
                        <p className="text-sm sm:text-base text-gray-400 mb-8 leading-relaxed">
                            Partner with Callisto Software Solution&apos;s engineering squad for resilient architecture, transparent delivery, and military-grade security.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                type="button"
                                onClick={handleInitiateDeploy}
                                className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-red-600 to-red-800 text-white font-black tracking-widest text-xs sm:text-sm rounded-xl overflow-hidden shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:shadow-[0_0_50px_rgba(220,38,38,0.65)] transition-all ring-1 ring-red-500/50"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    INITIATE SIMILAR BUILD
                                    <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </span>
                                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full ease-in-out" />
                            </button>
                            <button
                                type="button"
                                onClick={onBack}
                                className="w-full sm:w-auto px-7 py-4 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-gray-200 hover:text-white font-mono text-xs tracking-widest uppercase transition-all"
                            >
                                BACK TO HOME
                            </button>
                        </div>
                    </div>
                </motion.section>
            </motion.main>

            <Footer navigateTo={navigateTo} />
        </div>
    );
};

export default ServiceDetail;
