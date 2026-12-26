import React, { useEffect, useState } from 'react';

export const AnimatedCounter: React.FC<{ value: number; duration?: number }> = ({
  value,
  duration = 550,
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const end = Math.max(0, Math.floor(value));
    if (end === 0) {
      setDisplay(0);
      return;
    }
    let current = 0;
    const stepTime = Math.max(22, Math.floor(duration / end));
    const timer = window.setInterval(() => {
      current += 1;
      setDisplay(current);
      if (current >= end) {
        window.clearInterval(timer);
      }
    }, stepTime);
    return () => window.clearInterval(timer);
  }, [value, duration]);

  return <span>{display}</span>;
};
