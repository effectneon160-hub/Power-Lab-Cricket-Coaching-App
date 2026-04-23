import React, { useState, createElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaySquare, Trophy, Users, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
const slides = [
{
  id: 1,
  title: 'World-Class Coaching',
  description:
  'Access premium video modules and drills designed by professional cricket coaches.',
  icon: PlaySquare,
  color: 'text-brand-orange',
  bg: 'bg-brand-orange/10'
},
{
  id: 2,
  title: 'Track & Compete',
  description:
  'Earn points, climb the global leaderboard, and track your progress over time.',
  icon: Trophy,
  color: 'text-brand-green',
  bg: 'bg-brand-green/10'
},
{
  id: 3,
  title: 'Join the Community',
  description:
  'Connect with other athletes, share your progress, and get feedback in the lounge.',
  icon: Users,
  color: 'text-blue-500',
  bg: 'bg-blue-500/10'
}];

export default function OnboardingScreens() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { navigate } = useAppContext();
  const handleNext = () => {
    if (currentSlide === slides.length - 1) {
      navigate('auth');
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };
  const handleSkip = () => {
    navigate('auth');
  };
  return (
    <div className="flex flex-col h-full bg-brand-dark">
      <div className="flex justify-end p-6 pt-8">
        <button
          onClick={handleSkip}
          className="text-brand-muted font-medium text-sm hover:text-white transition-colors">
          
          Skip
        </button>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{
              opacity: 0,
              x: 50
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            exit={{
              opacity: 0,
              x: -50
            }}
            transition={{
              duration: 0.3
            }}
            className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            
            <div
              className={`w-32 h-32 rounded-full ${slides[currentSlide].bg} flex items-center justify-center mb-10`}>
              
              {createElement(slides[currentSlide].icon, {
                size: 64,
                className: slides[currentSlide].color,
                strokeWidth: 1.5
              })}
            </div>

            <h2 className="font-display text-3xl font-bold text-white mb-4">
              {slides[currentSlide].title}
            </h2>

            <p className="text-brand-muted text-base leading-relaxed">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-8 pb-12 flex flex-col items-center">
        {/* Indicators */}
        <div className="flex space-x-2 mb-8">
          {slides.map((_, index) =>
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8 bg-brand-orange' : 'w-2 bg-brand-border'}`} />

          )}
        </div>

        {/* Action Button */}
        <button
          onClick={handleNext}
          className="w-full bg-brand-orange text-white font-semibold py-4 rounded-xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-transform">
          
          <span>
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          </span>
          {currentSlide !== slides.length - 1 && <ChevronRight size={20} />}
        </button>
      </div>
    </div>);

}