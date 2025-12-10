interface PlayerProps {
  isJumping: boolean;
  isHit: boolean;
}

const Player = ({ isJumping, isHit }: PlayerProps) => {
  return (
    <div
      className={`absolute bottom-32 left-20 text-5xl transition-all duration-100 ${
        isJumping ? 'animate-jump' : 'animate-run'
      } ${isHit ? 'opacity-50 scale-110' : ''}`}
      style={{ zIndex: 10 }}
    >
      <div className="relative">
        {/* Coder character */}
        <span role="img" aria-label="coder" className="drop-shadow-lg">
          🧑‍💻
        </span>
        {/* Running effect particles */}
        {!isJumping && (
          <div className="absolute -bottom-2 -left-4 flex gap-1">
            <span className="text-sm opacity-60 animate-pulse">💨</span>
            <span className="text-xs opacity-40 animate-pulse delay-100">💨</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Player;