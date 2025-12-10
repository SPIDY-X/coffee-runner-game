interface ScoreboardProps {
  score: number;
  vibes: number;
  highScore: number;
}

const Scoreboard = ({ score, vibes, highScore }: ScoreboardProps) => {
  return (
    <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border shadow-xl">
      <div className="font-pixel text-xs space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">☕</span>
          <span className="text-accent">{score}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm">VIBES</span>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-sm transition-all duration-300 ${
                  i < vibes 
                    ? 'bg-game-energy shadow-[0_0_8px_hsl(var(--game-energy))]' 
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-xs">HI</span>
            <span className="text-primary">{highScore}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;