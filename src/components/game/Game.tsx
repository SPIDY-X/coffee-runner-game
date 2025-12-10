import { useState, useEffect, useCallback, useRef } from 'react';
import Background from './Background';
import Player from './Player';
import Obstacle from './Obstacle';
import Scoreboard from './Scoreboard';
import VibeMessage from './VibeMessage';

interface GameObstacle {
  id: number;
  type: 'coffee' | 'bug';
  position: number;
  collected: boolean;
}

interface Message {
  id: number;
  text: string;
  type: 'positive' | 'negative';
}

const POSITIVE_MESSAGES = [
  'Energy +1 ☕🔥',
  'CAFFEINATED! ⚡',
  'Code fuel! 💪',
  'Ship it! 🚀',
  'Vibe boost! ✨',
];

const NEGATIVE_MESSAGES = [
  'Bug hit! Vibe down 😭',
  'Syntax Error! 💀',
  'Stack overflow! 😵',
  'Console.log failed! 🐛',
  'Git conflict! 😱',
];

const Game = () => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'over'>('start');
  const [score, setScore] = useState(0);
  const [vibes, setVibes] = useState(5);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('coffeeRunnerHighScore');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [isJumping, setIsJumping] = useState(false);
  const [isHit, setIsHit] = useState(false);
  const [obstacles, setObstacles] = useState<GameObstacle[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const gameLoopRef = useRef<number>();
  const obstacleIdRef = useRef(0);
  const messageIdRef = useRef(0);
  const lastSpawnRef = useRef(0);

  const addMessage = useCallback((type: 'positive' | 'negative') => {
    const texts = type === 'positive' ? POSITIVE_MESSAGES : NEGATIVE_MESSAGES;
    const text = texts[Math.floor(Math.random() * texts.length)];
    const id = messageIdRef.current++;
    setMessages((prev) => [...prev, { id, text, type }]);
  }, []);

  const removeMessage = useCallback((id: number) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const jump = useCallback(() => {
    if (!isJumping && gameState === 'playing') {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 600);
    }
  }, [isJumping, gameState]);

  const startGame = useCallback(() => {
    setGameState('playing');
    setScore(0);
    setVibes(5);
    setObstacles([]);
    setMessages([]);
    setIsJumping(false);
    setIsHit(false);
    lastSpawnRef.current = Date.now();
  }, []);

  const endGame = useCallback(() => {
    setGameState('over');
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('coffeeRunnerHighScore', score.toString());
    }
  }, [score, highScore]);

  // Handle input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (gameState === 'start' || gameState === 'over') {
          startGame();
        } else {
          jump();
        }
      }
    };

    const handleTouch = () => {
      if (gameState === 'start' || gameState === 'over') {
        startGame();
      } else {
        jump();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouch);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, [gameState, jump, startGame]);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameLoop = () => {
      const now = Date.now();

      // Spawn obstacles
      if (now - lastSpawnRef.current > 1500 + Math.random() * 1000) {
        const type = Math.random() > 0.4 ? 'coffee' : 'bug';
        setObstacles((prev) => [
          ...prev,
          {
            id: obstacleIdRef.current++,
            type,
            position: window.innerWidth + 50,
            collected: false,
          },
        ]);
        lastSpawnRef.current = now;
      }

      // Move obstacles and check collisions
      setObstacles((prev) => {
        const playerLeft = 80;
        const playerRight = 140;
        const playerBottom = 128;
        const playerTop = isJumping ? 248 : 178;

        return prev
          .map((obstacle) => {
            const newPos = obstacle.position - 8;
            const obstacleLeft = newPos;
            const obstacleRight = newPos + 40;

            // Collision detection
            if (
              !obstacle.collected &&
              obstacleRight > playerLeft &&
              obstacleLeft < playerRight &&
              playerBottom < 178
            ) {
              if (!isJumping || (isJumping && playerTop < 200)) {
                // Hit!
                if (obstacle.type === 'coffee') {
                  setScore((s) => s + 1);
                  addMessage('positive');
                  return { ...obstacle, collected: true };
                } else {
                  setVibes((v) => {
                    const newVibes = v - 1;
                    if (newVibes <= 0) {
                      endGame();
                    }
                    return newVibes;
                  });
                  setIsHit(true);
                  setTimeout(() => setIsHit(false), 300);
                  addMessage('negative');
                  return { ...obstacle, collected: true };
                }
              }
            }

            return { ...obstacle, position: newPos };
          })
          .filter((o) => o.position > -100);
      });

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, isJumping, addMessage, endGame]);

  return (
    <div className="relative w-full h-screen overflow-hidden select-none cursor-pointer">
      <Background />
      
      <Scoreboard score={score} vibes={vibes} highScore={highScore} />

      {/* Game title */}
      <div className="absolute top-4 left-4">
        <h1 className="font-pixel text-lg text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]">
          COFFEE RUNNER
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Spacebar / Tap to jump
        </p>
      </div>

      {/* Player */}
      <Player isJumping={isJumping} isHit={isHit} />

      {/* Obstacles */}
      {obstacles.map((obstacle) => (
        <Obstacle
          key={obstacle.id}
          type={obstacle.type}
          position={obstacle.position}
          collected={obstacle.collected}
        />
      ))}

      {/* Messages */}
      {messages.map((msg) => (
        <VibeMessage
          key={msg.id}
          message={msg.text}
          type={msg.type}
          onComplete={() => removeMessage(msg.id)}
        />
      ))}

      {/* Start screen */}
      {gameState === 'start' && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm">
          <div className="text-center space-y-6 p-8">
            <div className="text-6xl animate-float">🧑‍💻☕</div>
            <h2 className="font-pixel text-2xl text-primary">COFFEE RUNNER</h2>
            <p className="text-foreground/80 max-w-xs">
              Collect coffee ☕ to boost your energy!<br />
              Avoid bugs 🐛 or lose your vibes!
            </p>
            <div className="font-pixel text-sm text-accent animate-pulse">
              PRESS SPACE OR TAP TO START
            </div>
          </div>
        </div>
      )}

      {/* Game over screen */}
      {gameState === 'over' && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="text-center space-y-6 p-8">
            <div className="text-5xl">😵💫</div>
            <h2 className="font-pixel text-xl text-game-danger">GAME OVER</h2>
            <div className="space-y-2">
              <p className="text-lg">
                Score: <span className="text-accent font-pixel">{score}</span> ☕
              </p>
              {score >= highScore && score > 0 && (
                <p className="font-pixel text-xs text-game-energy animate-pulse">
                  🎉 NEW HIGH SCORE! 🎉
                </p>
              )}
            </div>
            <div className="font-pixel text-sm text-primary animate-pulse">
              PRESS SPACE OR TAP TO RETRY
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Game;