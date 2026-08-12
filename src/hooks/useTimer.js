import { useState, useEffect, useCallback } from 'react';

export function useTimer() {
  const [startTime, setStartTime] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const reset = useCallback(() => {
    setStartTime(Date.now());
    setElapsed(0);
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resume = useCallback(() => {
    setStartTime(Date.now() - elapsed);
    setIsRunning(true);
  }, [elapsed]);

  useEffect(() => {
    if (!isRunning) return;
    
    const interval = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 100);
    
    return () => clearInterval(interval);
  }, [startTime, isRunning]);

  return {
    elapsed: Math.floor(elapsed / 1000),
    reset,
    pause,
    resume,
    isRunning
  };
}