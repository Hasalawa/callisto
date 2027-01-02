import React, { useState, useEffect, useRef } from 'react';
import { useScroll, useSpring, motion } from 'framer-motion';
import Home from './pages/Home';
import PlatformPage from './pages/Platform';
import ServiceDetail from './pages/ServiceDetail';
import ProjectDetail from './pages/ProjectDetail';
import NotFound from './pages/NotFound';
import { LoadingScreen } from './components/PageComponents';
import { preloadClickSound, playClickSound } from './utils/sound';
import { getClientNodeId } from './utils/clientNode';

// The site never changes the address itself, so "/" (and "/index.html") are the only real paths.
// Anything else, like a mistyped address, shows the Not Found page.
const KNOWN_PATHS = ['/', '/index.html'];

// Global red blur dot cursor shared across every page of the application (desktop viewports).
const CustomCursor = ({ isHovering }) => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX - 12}px`;
        cursorRef.current.style.top = `${e.clientY - 12}px`;
        cursorRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-6 h-6 bg-red-600 rounded-full pointer-events-none z-[1000] hidden md:block mix-blend-screen blur-[2px]"
      style={{
        left: -100,
        top: -100,
        opacity: 0,
        transform: isHovering ? 'scale(3)' : 'scale(1)',
        transition: 'transform 0.1s',
      }}
    />
  );
};

const App = () => {
  const [unknownPath, setUnknownPath] = useState(() => !KNOWN_PATHS.includes(window.location.pathname));
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [currentServiceId, setCurrentServiceId] = useState(null); // Track which service was clicked
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setTimeout(() => setLoading(false), 2500);
  }, []);

  // Lightweight visitor heartbeat so ACTIVE NODES reflects all live visitors across every page.
  useEffect(() => {
    const nodeId = getClientNodeId();
    const sendHeartbeat = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      fetch('/api/heartbeat', {
        method: 'POST',
        headers: { 'X-Callisto-Node': nodeId },
        keepalive: true,
      }).catch(() => { });
    };

    sendHeartbeat();
    const interval = setInterval(sendHeartbeat, 25000);
    return () => clearInterval(interval);
  }, []);

  // Global mouse click sound listener across all pages and components
  useEffect(() => {
    preloadClickSound();

    const handleGlobalClick = (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      // Match any button, role="button", input buttons, links, or clickable interactive controls
      const isClickable = target.closest(
        'button, [role="button"], a, input[type="button"], input[type="submit"], input[type="reset"], .cursor-pointer'
      );

      if (isClickable) {
        playClickSound();
      }
    };

    // Use capture phase so all clicks across all pages and modals are captured reliably
    document.addEventListener('click', handleGlobalClick, true);

    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, []);

  // Handle Navigation
  const handleNavigation = (destination) => {
    setIsHovering(false);
    // Check if destination starts with 'service-' (e.g., service-web-systems, service-cloud-solutions)
    if (destination.startsWith('service-')) {
      const serviceId = destination.replace('service-', '');
      setCurrentServiceId(serviceId);
      setCurrentPage('service-detail');
    } else if (destination.startsWith('project-')) {
      const projectId = destination.replace('project-', '');
      setCurrentProjectId(projectId);
      setCurrentPage('project-detail');
    } else {
      setCurrentPage(destination);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keep this below all hooks (hooks must run before any early return).
  if (unknownPath) {
    return (
      <>
        <CustomCursor isHovering={isHovering} />
        <NotFound
          path={window.location.pathname}
          onHome={() => {
            window.history.replaceState({}, '', '/'); // put "/" back in the address bar
            setUnknownPath(false);
          }}
        />
      </>
    );
  }

  if (loading) {
    return (
      <>
        <CustomCursor isHovering={isHovering} />
        <LoadingScreen title="CALLISTO" subtitle="SYSTEM INITIALIZING..." />
      </>
    );
  }

  return (
    <>
      <CustomCursor isHovering={isHovering} />
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-orange-600 origin-left z-50" style={{ scaleX }} />
      <motion.div className="fixed top-0 left-0 bottom-0 w-1 bg-red-600 origin-top z-50 shadow-[0_0_15px_rgba(220,38,38,0.8)] hidden md:block" style={{ scaleY }} />

      {currentPage === 'home' && <Home navigateTo={handleNavigation} setIsHovering={setIsHovering} />}
      {currentPage === 'platform' && <PlatformPage onBack={() => handleNavigation('home')} navigateTo={handleNavigation} />}
      {currentPage === 'service-detail' && <ServiceDetail serviceId={currentServiceId} onBack={() => handleNavigation('home')} navigateTo={handleNavigation} />}
      {currentPage === 'project-detail' && <ProjectDetail projectId={currentProjectId} onBack={() => handleNavigation('home')} navigateTo={handleNavigation} />}
    </>
  );
};

export default App;
