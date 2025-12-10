import { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

const Background = () => {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 60,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 2,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Lofi gradient sky */}
      <div className="absolute inset-0 game-container" />
      
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-foreground/60 animate-star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Moon */}
      <div className="absolute top-8 right-12 w-16 h-16 rounded-full bg-foreground/20 shadow-[0_0_40px_rgba(255,255,255,0.3)]" />
      <div className="absolute top-10 right-14 w-10 h-10 rounded-full bg-game-sky" />

      {/* Distant buildings silhouette */}
      <div className="absolute bottom-32 left-0 right-0 flex items-end gap-1 opacity-30">
        {[40, 60, 35, 80, 50, 70, 45, 90, 55, 65, 40, 75].map((height, i) => (
          <div
            key={i}
            className="flex-1 bg-secondary"
            style={{ height: `${height}px` }}
          />
        ))}
      </div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-32 ground-layer" />
      <div className="absolute bottom-28 left-0 right-0 h-4 bg-game-ground/50" />
    </div>
  );
};

export default Background;