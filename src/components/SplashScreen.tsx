import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function SplashScreen() {
  const { navigate } = useAppContext();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <div className="flex flex-col items-center justify-center h-full bg-brand-dark relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-orange/20 rounded-full blur-[80px]"></div>

      <motion.div
        initial={{
          scale: 0.8,
          opacity: 0
        }}
        animate={{
          scale: 1,
          opacity: 1
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}
        className="relative z-10 flex flex-col items-center">
        
        <div className="w-24 h-24 bg-brand-orange rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(255,107,44,0.4)] rotate-3">
          <Activity
            size={48}
            className="text-white -rotate-3"
            strokeWidth={2.5} />
          
        </div>

        <h1 className="font-display text-4xl font-bold text-white tracking-tight mb-2">
          POWER<span className="text-brand-orange">LAB</span>
        </h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.5,
            duration: 0.5
          }}
          className="text-brand-muted font-medium tracking-wide uppercase text-sm">
          
          Elevate Your Game
        </motion.p>
      </motion.div>
    </div>);

}