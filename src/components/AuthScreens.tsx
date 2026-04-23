import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function AuthScreens() {
  const [isLogin, setIsLogin] = useState(true);
  const { navigate } = useAppContext();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('subscription');
  };
  return (
    <div className="flex flex-col h-full bg-brand-dark overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="pt-16 pb-8 px-6">
        <h1 className="font-display text-3xl font-bold text-white mb-2">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        <p className="text-brand-muted">
          {isLogin ?
          'Sign in to continue your training.' :
          'Join the ultimate cricket coaching platform.'}
        </p>
      </div>

      {/* Tabs */}
      <div className="px-6 mb-8">
        <div className="flex p-1 bg-brand-surface rounded-xl">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${isLogin ? 'bg-brand-border text-white shadow-sm' : 'text-brand-muted'}`}>
            
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${!isLogin ? 'bg-brand-border text-white shadow-sm' : 'text-brand-muted'}`}>
            
            Sign Up
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 flex-1">
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin &&
          <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User size={20} className="text-brand-muted" />
              </div>
              <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-brand-surface border border-brand-border rounded-xl py-4 pl-12 pr-4 text-white placeholder-brand-muted focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
              required />
            
            </div>
          }

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail size={20} className="text-brand-muted" />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-brand-surface border border-brand-border rounded-xl py-4 pl-12 pr-4 text-white placeholder-brand-muted focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
              required />
            
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock size={20} className="text-brand-muted" />
            </div>
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-brand-surface border border-brand-border rounded-xl py-4 pl-12 pr-4 text-white placeholder-brand-muted focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
              required />
            
          </div>

          {isLogin &&
          <div className="flex justify-end">
              <button
              type="button"
              className="text-sm text-brand-orange font-medium">
              
                Forgot Password?
              </button>
            </div>
          }

          <button
            type="submit"
            className="w-full bg-brand-orange text-white font-semibold py-4 rounded-xl flex items-center justify-center space-x-2 mt-6 active:scale-[0.98] transition-transform">
            
            <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-8 mb-6 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-brand-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-brand-dark text-brand-muted">
              Or continue with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pb-8">
          <button className="flex items-center justify-center space-x-2 bg-brand-surface border border-brand-border py-3 rounded-xl hover:bg-brand-border transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
              
            </svg>
            <span className="text-sm font-medium">Google</span>
          </button>
          <button className="flex items-center justify-center space-x-2 bg-brand-surface border border-brand-border py-3 rounded-xl hover:bg-brand-border transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.79 3.59-.76 1.56.04 2.87.66 3.65 1.81-3.02 1.81-2.54 5.92.48 7.15-.71 1.72-1.57 3.12-2.8 4.01v-.04zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <span className="text-sm font-medium">Apple</span>
          </button>
        </div>
      </div>
    </div>);

}