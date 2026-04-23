import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Shield, Zap, Video, Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function SubscriptionScreen() {
  const [plan, setPlan] = useState<'monthly' | 'annual'>('monthly');
  const [showSuccess, setShowSuccess] = useState(false);
  const { subscribe } = useAppContext();
  const handleSubscribe = () => {
    setShowSuccess(true);
    setTimeout(() => {
      subscribe();
    }, 2000);
  };
  const features = [
  {
    icon: Video,
    text: 'Full access to all training modules'
  },
  {
    icon: Zap,
    text: 'Personalized progress tracking'
  },
  {
    icon: Users,
    text: 'Weekly live coaching sessions'
  },
  {
    icon: Shield,
    text: 'Community lounge access'
  }];

  return (
    <div className="flex flex-col h-full bg-brand-dark relative">
      {/* Success Overlay */}
      <AnimatePresence>
        {showSuccess &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          className="absolute inset-0 z-50 bg-brand-dark flex flex-col items-center justify-center p-6">
          
            <motion.div
            initial={{
              scale: 0.5,
              opacity: 0
            }}
            animate={{
              scale: 1,
              opacity: 1
            }}
            transition={{
              type: 'spring',
              bounce: 0.5
            }}
            className="w-24 h-24 bg-brand-green rounded-full flex items-center justify-center mb-6">
            
              <Check size={48} className="text-brand-dark" strokeWidth={3} />
            </motion.div>
            <h2 className="font-display text-3xl font-bold text-white mb-2 text-center">
              Payment Successful!
            </h2>
            <p className="text-brand-muted text-center">
              Welcome to Power Lab Premium.
            </p>
          </motion.div>
        }
      </AnimatePresence>

      {/* Header */}
      <div className="pt-12 pb-6 px-6 relative">
        <button
          onClick={() => subscribe()} // Skip for prototype
          className="absolute top-12 right-6 text-brand-muted hover:text-white">
          
          <X size={24} />
        </button>
        <h1 className="font-display text-3xl font-bold text-white mb-2 mt-4">
          Unlock Premium
        </h1>
        <p className="text-brand-muted">
          Get the ultimate coaching experience and take your game to the next
          level.
        </p>
      </div>

      {/* Plans */}
      <div className="px-6 space-y-4 mb-8">
        <button
          onClick={() => setPlan('monthly')}
          className={`w-full p-5 rounded-2xl border-2 text-left transition-all ${plan === 'monthly' ? 'border-brand-orange bg-brand-orange/10' : 'border-brand-border bg-brand-surface'}`}>
          
          <div className="flex justify-between items-center mb-1">
            <h3 className="font-semibold text-lg text-white">Monthly Plan</h3>
            {plan === 'monthly' &&
            <div className="w-5 h-5 rounded-full bg-brand-orange flex items-center justify-center">
                <Check size={12} className="text-white" />
              </div>
            }
            {plan !== 'monthly' &&
            <div className="w-5 h-5 rounded-full border-2 border-brand-muted"></div>
            }
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="font-display text-2xl font-bold text-white">
              £49.99
            </span>
            <span className="text-brand-muted text-sm">/month</span>
          </div>
        </button>

        <button
          onClick={() => setPlan('annual')}
          className={`w-full p-5 rounded-2xl border-2 text-left transition-all relative overflow-hidden ${plan === 'annual' ? 'border-brand-orange bg-brand-orange/10' : 'border-brand-border bg-brand-surface'}`}>
          
          <div className="absolute top-0 right-0 bg-brand-green text-brand-dark text-xs font-bold px-3 py-1 rounded-bl-lg">
            SAVE 20%
          </div>
          <div className="flex justify-between items-center mb-1">
            <h3 className="font-semibold text-lg text-white">Annual Plan</h3>
            {plan === 'annual' &&
            <div className="w-5 h-5 rounded-full bg-brand-orange flex items-center justify-center">
                <Check size={12} className="text-white" />
              </div>
            }
            {plan !== 'annual' &&
            <div className="w-5 h-5 rounded-full border-2 border-brand-muted"></div>
            }
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="font-display text-2xl font-bold text-white">
              £39.99
            </span>
            <span className="text-brand-muted text-sm">/month</span>
          </div>
          <p className="text-brand-green text-xs mt-1">Billed £479.88 yearly</p>
        </button>
      </div>

      {/* Features */}
      <div className="px-6 flex-1">
        <h4 className="text-sm font-semibold text-brand-muted uppercase tracking-wider mb-4">
          What's Included
        </h4>
        <ul className="space-y-4">
          {features.map((feature, idx) =>
          <li key={idx} className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-brand-surface flex items-center justify-center shrink-0">
                <feature.icon size={16} className="text-brand-orange" />
              </div>
              <span className="text-sm text-white">{feature.text}</span>
            </li>
          )}
        </ul>
      </div>

      {/* Footer */}
      <div className="p-6 pt-4 border-t border-brand-border bg-brand-dark">
        <button
          onClick={handleSubscribe}
          className="w-full bg-brand-orange text-white font-semibold py-4 rounded-xl active:scale-[0.98] transition-transform shadow-[0_0_20px_rgba(255,107,44,0.3)]">
          
          Subscribe Now
        </button>
        <p className="text-center text-xs text-brand-muted mt-4">
          Cancel anytime. Terms & Conditions apply.
        </p>
      </div>
    </div>);

}