import { useState, useEffect } from 'react';
import { formatTime } from '../utils/time';

interface TimerProps {
  isRunning: boolean;
  onStart: () => void;
  onStop: (seconds: number) => void;
}

export const Timer = ({ isRunning, onStart, onStop }: TimerProps) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: number | undefined;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setSeconds(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const handleStop = () => {
    onStop(seconds);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-6">
        <div className="text-6xl font-bold text-gray-800 font-mono">
          {formatTime(seconds)}
        </div>
      </div>

      <div className="flex gap-4 justify-center">
        {!isRunning ? (
          <button
            onClick={onStart}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Старт
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Стоп
          </button>
        )}
      </div>
    </div>
  );
};