import { useEffect, useState } from 'react';

export default function AnimatedNumber({ value, duration = 800 }) {
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    const match = String(value).match(/^([^\d]*)([\d.]+)([^\d]*)$/);
    if (!match) {
      setDisplayValue(String(value));
      return;
    }

    const prefix = match[1] || '';
    const numericPart = parseFloat(match[2]);
    const suffix = match[3] || '';

    if (isNaN(numericPart)) {
      setDisplayValue(String(value));
      return;
    }

    let start = 0;
    const startTime = performance.now();
    let animationFrameId;

    const updateNumber = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      if (elapsedTime >= duration) {
        setDisplayValue(String(value));
        return;
      }

      const progress = elapsedTime / duration;
      const easedProgress = progress * (2 - progress);
      const currentNumber = start + easedProgress * (numericPart - start);

      if (Number.isInteger(numericPart)) {
        setDisplayValue(`${prefix}${Math.round(currentNumber)}${suffix}`);
      } else {
        setDisplayValue(`${prefix}${currentNumber.toFixed(1)}${suffix}`);
      }

      animationFrameId = requestAnimationFrame(updateNumber);
    };

    animationFrameId = requestAnimationFrame(updateNumber);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  return <>{displayValue}</>;
}
