interface ObstacleProps {
  type: 'coffee' | 'bug';
  position: number;
  collected?: boolean;
}

const Obstacle = ({ type, position, collected }: ObstacleProps) => {
  if (collected) return null;

  return (
    <div
      className={`absolute bottom-32 text-4xl transition-transform ${
        type === 'coffee' ? 'animate-float animate-pulse-glow' : 'animate-wobble'
      }`}
      style={{
        left: position,
        zIndex: 5,
      }}
    >
      {type === 'coffee' ? (
        <span role="img" aria-label="coffee" className="drop-shadow-[0_0_10px_rgba(200,150,100,0.8)]">
          ☕
        </span>
      ) : (
        <span role="img" aria-label="bug" className="drop-shadow-[0_0_8px_rgba(100,200,100,0.6)]">
          🐛
        </span>
      )}
    </div>
  );
};

export default Obstacle;