import React, { useState, useEffect } from 'react';

interface CounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  onComplete?: () => void;
}

export const Counter = ({ value, duration = 2, suffix = "", prefix = "", onComplete }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const totalFrames = duration * 60;
    let frame = 0;

    const update = () => {
      frame++;
      const progress = frame / totalFrames;
      const currentCount = Math.floor(end * (1 - Math.pow(1 - progress, 3))); // Ease out cubic
      
      if (frame <= totalFrames) {
        setCount(currentCount);
        requestAnimationFrame(update);
      } else {
        setCount(end);
        if (onComplete) onComplete();
      }
    };

    update();
  }, [value, duration, onComplete]);

  return (
    <span>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
};
