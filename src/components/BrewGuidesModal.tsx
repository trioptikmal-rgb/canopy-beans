import React, { useState, useEffect } from 'react';
import { BrewGuide } from '../types';
import { BREW_GUIDES } from '../data/coffeeData';
import { X, Play, Pause, RotateCcw, Check, Sparkles, Droplets, Thermometer, Timer } from 'lucide-react';

interface BrewGuidesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (title: string, message?: string) => void;
}

export const BrewGuidesModal: React.FC<BrewGuidesModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [selectedGuide, setSelectedGuide] = useState<BrewGuide>(BREW_GUIDES[0]);
  const [coffeeGrams, setCoffeeGrams] = useState<number>(BREW_GUIDES[0].defaultCoffeeGrams);
  
  // Interactive Step Timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [stepSecondsLeft, setStepSecondsLeft] = useState(BREW_GUIDES[0].steps[0].timeSeconds);

  useEffect(() => {
    setCoffeeGrams(selectedGuide.defaultCoffeeGrams);
    setActiveStepIndex(0);
    setStepSecondsLeft(selectedGuide.steps[0].timeSeconds);
    setTimerRunning(false);
  }, [selectedGuide]);

  useEffect(() => {
    let interval: any = null;
    if (timerRunning && stepSecondsLeft > 0) {
      interval = setInterval(() => {
        setStepSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerRunning && stepSecondsLeft === 0) {
      if (activeStepIndex < selectedGuide.steps.length - 1) {
        setActiveStepIndex((prev) => prev + 1);
        setStepSecondsLeft(selectedGuide.steps[activeStepIndex + 1].timeSeconds);
      } else {
        setTimerRunning(false);
        onShowToast('Brew Complete!', `Enjoy your perfect cup of ${selectedGuide.title}.`);
      }
    }
    return () => clearInterval(interval);
  }, [timerRunning, stepSecondsLeft, activeStepIndex, selectedGuide, onShowToast]);

  if (!isOpen) return null;

  // Calculate ratio
  const ratioNumber = parseInt(selectedGuide.ratio.split(':')[1]) || 15;
  const calculatedWater = coffeeGrams * ratioNumber;

  const handleToggleTimer = () => {
    setTimerRunning(!timerRunning);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setActiveStepIndex(0);
    setStepSecondsLeft(selectedGuide.steps[0].timeSeconds);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FDFCF8] w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden border border-[#E6E2DC] flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Bar: Brew Method Selection */}
        <div className="md:w-1/3 bg-[#F5F2ED] p-6 border-b md:border-b-0 md:border-r border-[#E6E2DC] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-label-caps text-[#D4A373] uppercase tracking-widest font-bold">
                Canopy Brew Bar
              </span>
              <button onClick={onClose} className="md:hidden text-[#4A443F]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-headline-md text-2xl text-[#4A443F] font-serif font-light mb-4">
              Brew Guides
            </h3>

            <div className="space-y-2">
              {BREW_GUIDES.map((guide) => (
                <button
                  key={guide.id}
                  onClick={() => setSelectedGuide(guide)}
                  className={`w-full p-3.5 text-left rounded-full transition-all flex items-center justify-between px-5 ${
                    selectedGuide.id === guide.id
                      ? 'bg-[#8B9474] text-white shadow-md'
                      : 'bg-white hover:bg-[#EBF0E6] text-[#4A443F] border border-[#E6E2DC]'
                  }`}
                >
                  <div>
                    <span className="font-serif font-light text-sm block">{guide.title}</span>
                    <span className={`text-xs block mt-0.5 ${selectedGuide.id === guide.id ? 'text-white/80' : 'text-[#4A443F]/60'}`}>
                      Ratio {guide.ratio} &bull; {guide.totalTime}
                    </span>
                  </div>
                  <Sparkles className={`w-4 h-4 ${selectedGuide.id === guide.id ? 'text-[#D4A373]' : 'text-transparent'}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 p-3.5 bg-[#EBF0E6] rounded-[16px] text-xs text-[#8B9474] border border-[#E6E2DC]">
            <span className="font-bold block mb-1">Pro Tip:</span>
            <p className="italic">"{selectedGuide.proTip}"</p>
          </div>
        </div>

        {/* Right Side: Interactive Ratio Calculator & Step-By-Step Timer */}
        <div className="md:w-2/3 p-6 md:p-8 flex flex-col justify-between relative overflow-y-auto">
          <button
            onClick={onClose}
            className="hidden md:flex absolute top-4 right-4 text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#8B9474] text-white text-[10px] font-bold px-3 py-0.5 rounded-full font-label-caps uppercase">
                {selectedGuide.method}
              </span>
              <span className="text-xs text-[#4A443F]/70">Target Brew Time: {selectedGuide.totalTime}</span>
            </div>

            <h2 className="font-headline-md text-2xl sm:text-3xl text-[#4A443F] font-serif font-light mt-1">
              {selectedGuide.title} Guide
            </h2>
            <p className="text-sm text-[#4A443F]/80 mt-1">
              {selectedGuide.description}
            </p>

            {/* Dynamic Water & Coffee Ratio Calculator */}
            <div className="mt-6 p-4 bg-[#F5F2ED] rounded-[20px] border border-[#E6E2DC] space-y-3">
              <div className="flex justify-between items-center text-xs font-label-caps uppercase tracking-wider font-bold text-[#4A443F]">
                <span>Interactive Water Calculator (Ratio {selectedGuide.ratio})</span>
                <span className="text-[#D4A373]">{coffeeGrams}g Coffee = {calculatedWater}ml Water</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs text-[#4A443F] font-bold">12g</span>
                <input
                  type="range"
                  min="12"
                  max="40"
                  step="1"
                  value={coffeeGrams}
                  onChange={(e) => setCoffeeGrams(Number(e.target.value))}
                  className="flex-1 accent-[#8B9474] cursor-pointer"
                />
                <span className="text-xs text-[#4A443F] font-bold">40g</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                <div className="bg-white p-2.5 rounded-full border border-[#E6E2DC] flex items-center justify-center gap-1.5 text-[#4A443F] font-semibold">
                  <Droplets className="w-3.5 h-3.5 text-[#D4A373]" /> {calculatedWater}g Water
                </div>
                <div className="bg-white p-2.5 rounded-full border border-[#E6E2DC] flex items-center justify-center gap-1.5 text-[#4A443F] font-semibold">
                  <Thermometer className="w-3.5 h-3.5 text-[#D4A373]" /> {selectedGuide.waterTemp}
                </div>
                <div className="bg-white p-2.5 rounded-full border border-[#E6E2DC] flex items-center justify-center gap-1.5 text-[#4A443F] font-semibold">
                  <Timer className="w-3.5 h-3.5 text-[#D4A373]" /> {selectedGuide.grindSize}
                </div>
              </div>
            </div>

            {/* Interactive Step Timer Banner */}
            <div className="mt-6 p-5 bg-[#4A443F] text-[#F5F2ED] rounded-[20px] shadow-md flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="text-[10px] font-label-caps uppercase tracking-widest text-[#D4A373] font-bold block">
                  Active Brew Timer &bull; Step {activeStepIndex + 1} of {selectedGuide.steps.length}
                </span>
                <h4 className="font-serif font-light text-base text-[#F5F2ED]">
                  {selectedGuide.steps[activeStepIndex].title}
                </h4>
                <p className="text-xs text-[#F5F2ED]/80 mt-0.5 max-w-md">
                  {selectedGuide.steps[activeStepIndex].description}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-bold text-[#D4A373] bg-[#3A3531] px-3.5 py-1 rounded-full border border-[#D4A373]/30">
                  {Math.floor(stepSecondsLeft / 60)}:{(stepSecondsLeft % 60).toString().padStart(2, '0')}
                </span>
                <button
                  onClick={handleToggleTimer}
                  className="bg-[#8B9474] hover:bg-[#727B5C] text-white p-2.5 rounded-full transition-transform active:scale-95 shadow"
                >
                  {timerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
                <button
                  onClick={handleResetTimer}
                  className="bg-[#3A3531] hover:bg-[#4A443F] text-[#F5F2ED] p-2.5 rounded-full transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Step list overview */}
            <div className="mt-6 space-y-3">
              <span className="text-xs font-label-caps uppercase tracking-wider text-[#4A443F] font-bold block">
                All Steps Overview
              </span>
              {selectedGuide.steps.map((st, idx) => (
                <div
                  key={st.step}
                  onClick={() => {
                    setActiveStepIndex(idx);
                    setStepSecondsLeft(st.timeSeconds);
                    setTimerRunning(false);
                  }}
                  className={`p-3.5 rounded-[16px] border text-xs cursor-pointer transition-all flex items-start gap-3 ${
                    idx === activeStepIndex
                      ? 'border-[#8B9474] bg-[#F5F2ED] font-medium'
                      : 'border-[#E6E2DC] bg-white hover:bg-[#F5F2ED]'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0 mt-0.5 text-[10px] ${
                    idx === activeStepIndex ? 'bg-[#8B9474] text-white' : 'bg-[#EBF0E6] text-[#8B9474]'
                  }`}>
                    {st.step}
                  </span>
                  <div className="flex-1">
                    <div className="flex justify-between font-bold text-[#4A443F]">
                      <span className="font-serif font-light">{st.title}</span>
                      <span className="text-[#D4A373]">{st.timeSeconds}s</span>
                    </div>
                    <p className="text-[#4A443F]/80 mt-0.5">{st.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
