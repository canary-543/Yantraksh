
import React, { useState, useEffect } from 'react';

interface LoadingBarProps {
  targetProgress: number;
}

const LoadingBar: React.FC<LoadingBarProps> = ({ targetProgress }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timeoutId: number;

    const updateProgress = () => {
      setProgress((prev) => {
        if (prev >= targetProgress) return prev;

        // Simulate variable loading speed
        // Starts fast, then slows down as it approaches the stall point
        const remaining = targetProgress - prev;
        const increment = Math.max(0.1, Math.min(Math.random() * 2, remaining * 0.1));
        
        const nextValue = prev + increment;
        
        // Ensure we don't exceed the target
        return nextValue >= targetProgress ? targetProgress : nextValue;
      });

      // Randomized intervals to make it feel "real"
      const nextInterval = progress < 30 ? 50 : progress < 60 ? 150 : 300;
      timeoutId = window.setTimeout(updateProgress, nextInterval);
    };

    updateProgress();

    return () => clearTimeout(timeoutId);
  }, [progress, targetProgress]);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] bg-white/5 z-50">
      <div 
        className="h-full bg-blue-500 transition-all duration-300 ease-out shimmer-effect shadow-[0_0_12px_rgba(59,130,246,0.8)]"
        style={{ width: `${progress}%` }}
      />
      
      {/* Subtle active pulse when stalled */}
      {progress >= targetProgress && (
        <div 
          className="absolute top-[-1px] w-8 h-[4px] bg-blue-400 blur-md animate-pulse opacity-60"
          style={{ left: `${progress}%`, transform: 'translateX(-100%)' }}
        />
      )}
    </div>
  );
};

export default LoadingBar;
