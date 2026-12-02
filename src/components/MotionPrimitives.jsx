import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const EASE_EXPO = [0.16, 1, 0.3, 1];

export function RevealText({ children, delay = 0, className = '', as = 'div' }) {
  const prefersReduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className="overflow-hidden">
      <Component
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.85, delay, ease: EASE_EXPO }}
        className={className}
      >
        {children}
      </Component>
    </div>
  );
}

export function FadeUp({ children, delay = 0, className = '' }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.75, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImage({ src, alt, className = '', imgClassName = '', speed = 40 }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={prefersReduced ? undefined : { y, scale: 1.12 }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function MagneticButton({ children, className = '', onClick, type = 'button', disabled = false }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (prefersReduced || disabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setPos({ x, y });
  };

  const handleLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function AnimatedCounter({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView || prefersReduced) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * value);
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(step);
    };

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value, prefersReduced]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString('en-BD')}
      {suffix}
    </span>
  );
}

export function IntroPreloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('verdantia_intro_seen');
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(
      () => {
        setVisible(false);
        sessionStorage.setItem('verdantia_intro_seen', '1');
      },
      prefersReduced ? 200 : 1250
    );
    return () => clearTimeout(timer);
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: EASE_EXPO }}
          className="fixed inset-0 z-[100] bg-forest flex flex-col items-center justify-center text-ivory pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
            className="text-center"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-lime-soft mb-3">
              Agronomy • Precision • Harvest
            </p>
            <h1 className="font-serif text-5xl md:text-7xl tracking-editorial font-medium text-ivory">
              VERDANTIA
            </h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE_EXPO }}
              className="h-[1px] w-36 bg-gold mx-auto mt-5 origin-left"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ToastBanner() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.35, ease: EASE_EXPO }}
          className="fixed bottom-6 right-6 z-[90] flex items-center gap-3 bg-forest text-ivory px-5 py-3.5 shadow-2xl border border-gold/30 max-w-sm"
        >
          <span className="w-6 h-6 rounded-full bg-emerald-brand flex items-center justify-center shrink-0">
            {toast.type === 'info' ? <Info className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
          </span>
          <p className="text-sm font-medium leading-snug">{toast.message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

