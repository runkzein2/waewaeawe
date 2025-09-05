
import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  endDate: Date;
  className?: string;
  onEnd?: () => void;
}

const CountdownTimer = ({ endDate, className = "", onEnd }: CountdownTimerProps) => {
  const calculateTimeLeft = () => {
    const difference = Number(endDate) - Date.now();
    
    if (difference <= 0) {
      if (onEnd) onEnd();
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const formatTime = (value: number) => {
    return value.toString().padStart(2, '0');
  };

  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      {timeLeft.days > 0 && (
        <>
          <div className="text-center">
            <div className="font-mono">{formatTime(timeLeft.days)}</div>
            <div className="text-xs text-gray-600">days</div>
          </div>
          <span className="text-gray-400">:</span>
        </>
      )}
      <div className="text-center">
        <div className="font-mono">{formatTime(timeLeft.hours)}</div>
        <div className="text-xs text-gray-600">hrs</div>
      </div>
      <span className="text-gray-400">:</span>
      <div className="text-center">
        <div className="font-mono">{formatTime(timeLeft.minutes)}</div>
        <div className="text-xs text-gray-600">min</div>
      </div>
      <span className="text-gray-400">:</span>
      <div className="text-center">
        <div className="font-mono">{formatTime(timeLeft.seconds)}</div>
        <div className="text-xs text-gray-600">sec</div>
      </div>
    </div>
  );
};

export default CountdownTimer;
