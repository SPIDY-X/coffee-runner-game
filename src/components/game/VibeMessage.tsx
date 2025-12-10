import { useEffect, useState } from 'react';

interface VibeMessageProps {
  message: string;
  type: 'positive' | 'negative';
  onComplete: () => void;
}

const VibeMessage = ({ message, type, onComplete }: VibeMessageProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`absolute top-1/3 left-1/2 -translate-x-1/2 font-pixel text-lg animate-fade-up whitespace-nowrap ${
        type === 'positive' 
          ? 'text-game-energy drop-shadow-[0_0_15px_hsl(var(--game-energy))]' 
          : 'text-game-danger drop-shadow-[0_0_15px_hsl(var(--game-danger))]'
      }`}
    >
      {message}
    </div>
  );
};

export default VibeMessage;