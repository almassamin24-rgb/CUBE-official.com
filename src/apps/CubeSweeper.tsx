import React, { useState, useEffect } from 'react';
import { Flag, Play, RefreshCw, Trophy } from 'lucide-react';

interface Cell {
  x: number;
  y: number;
  hasMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

export const CubeSweeper: React.FC = () => {
  const size = 9;
  const mineCount = 10;

  const [board, setBoard] = useState<Cell[][]>([]);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');
  const [flagsCount, setFlagsCount] = useState(0);
  const [timer, setTimer] = useState(0);
  const [smiley, setSmiley] = useState<'😊' | '😮' | '😵' | '😎'>('😊');

  // Initialize/Reset Game
  const initGame = () => {
    // Generate empty board
    const tempBoard: Cell[][] = [];
    for (let y = 0; y < size; y++) {
      const row: Cell[] = [];
      for (let x = 0; x < size; x++) {
        row.push({
          x,
          y,
          hasMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0,
        });
      }
      tempBoard.push(row);
    }

    // Place mines randomly
    let minesPlaced = 0;
    while (minesPlaced < mineCount) {
      const rx = Math.floor(Math.random() * size);
      const ry = Math.floor(Math.random() * size);
      if (!tempBoard[ry][rx].hasMine) {
        tempBoard[ry][rx].hasMine = true;
        minesPlaced++;
      }
    }

    // Calculate neighbor mine counts
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (tempBoard[y][x].hasMine) continue;
        let count = 0;
        // Check 8 neighbors
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = y + dy;
            const nx = x + dx;
            if (ny >= 0 && ny < size && nx >= 0 && nx < size) {
              if (tempBoard[ny][nx].hasMine) count++;
            }
          }
        }
        tempBoard[y][x].neighborMines = count;
      }
    }

    setBoard(tempBoard);
    setGameState('idle');
    setFlagsCount(0);
    setTimer(0);
    setSmiley('😊');
  };

  useEffect(() => {
    initGame();
  }, []);

  // Timer Effect
  useEffect(() => {
    if (gameState !== 'playing') return;
    const interval = setInterval(() => {
      setTimer((t) => Math.min(t + 1, 999));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState]);

  // Handle cell click (Reveal)
  const revealCell = (x: number, y: number) => {
    if (gameState === 'won' || gameState === 'lost') return;
    
    let currentBoard = [...board.map((row) => [...row])];
    let cell = currentBoard[y][x];

    if (cell.isRevealed || cell.isFlagged) return;

    // Start timer on first move
    let currentStatus = gameState;
    if (currentStatus === 'idle') {
      currentStatus = 'playing';
      setGameState('playing');
    }

    // Hit a mine
    if (cell.hasMine) {
      setGameState('lost');
      setSmiley('😵');
      revealAllMines(currentBoard, false);
      return;
    }

    // Reveal cell and propagate if zero
    const propagateReveal = (b: Cell[][], cx: number, cy: number) => {
      const c = b[cy][cx];
      if (c.isRevealed || c.isFlagged) return;
      c.isRevealed = true;

      if (c.neighborMines === 0) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = cy + dy;
            const nx = cx + dx;
            if (ny >= 0 && ny < size && nx >= 0 && nx < size) {
              propagateReveal(b, nx, ny);
            }
          }
        }
      }
    };

    propagateReveal(currentBoard, x, y);

    // Check for win condition
    let unrevealedSafeCells = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const item = currentBoard[r][c];
        if (!item.hasMine && !item.isRevealed) {
          unrevealedSafeCells++;
        }
      }
    }

    if (unrevealedSafeCells === 0) {
      setGameState('won');
      setSmiley('😎');
      revealAllMines(currentBoard, true);
    } else {
      setBoard(currentBoard);
    }
  };

  const revealAllMines = (currBoard: Cell[][], didWin: boolean) => {
    const updated = currBoard.map((row) =>
      row.map((cell) => {
        if (cell.hasMine) {
          return { ...cell, isRevealed: true, isFlagged: didWin };
        }
        return cell;
      })
    );
    setBoard(updated);
  };

  // Handle right click (Flag)
  const flagCell = (e: React.MouseEvent, x: number, y: number) => {
    e.preventDefault();
    if (gameState === 'won' || gameState === 'lost' || gameState === 'idle' && timer === 0) return;

    const currentBoard = [...board.map((row) => [...row])];
    const cell = currentBoard[y][x];

    if (cell.isRevealed) return;

    const newFlaggedState = !cell.isFlagged;
    cell.isFlagged = newFlaggedState;
    setFlagsCount((fc) => fc + (newFlaggedState ? 1 : -1));
    setBoard(currentBoard);
  };

  // Get color for mine indicators
  const getNumberColor = (num: number) => {
    const colors = [
      '',
      'text-blue-700 font-bold',
      'text-emerald-700 font-bold',
      'text-red-600 font-bold',
      'text-indigo-900 font-bold',
      'text-amber-800 font-bold',
      'text-cyan-700 font-bold',
      'text-black font-extrabold',
      'text-neutral-500 font-bold',
    ];
    return colors[num] || 'text-black';
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#c0c0c0] p-4 text-black select-none">
      {/* Game Bevel Container */}
      <div className="win98-outset p-2 flex flex-col items-center max-w-xs">
        {/* Top Header Panel (Mines count, Smiley reset, Timer) */}
        <div className="win98-inset bg-neutral-200 w-full flex items-center justify-between p-1.5 mb-3">
          {/* Mines Counter */}
          <div className="bg-black text-red-500 font-mono text-lg px-2 py-0.5 leading-none font-bold rounded-xs min-w-[45px] text-center border border-neutral-700">
            {Math.max(0, mineCount - flagsCount).toString().padStart(3, '0')}
          </div>

          {/* Smiley Reset Button */}
          <button
            onClick={initGame}
            onMouseDown={() => setSmiley('😮')}
            onMouseUp={() => setSmiley(gameState === 'won' ? '😎' : gameState === 'lost' ? '😵' : '😊')}
            className="win98-button w-8 h-8 flex items-center justify-center text-lg active:scale-95"
            title="Restart Game"
          >
            {smiley}
          </button>

          {/* Timer Clock */}
          <div className="bg-black text-red-500 font-mono text-lg px-2 py-0.5 leading-none font-bold rounded-xs min-w-[45px] text-center border border-neutral-700">
            {timer.toString().padStart(3, '0')}
          </div>
        </div>

        {/* Minesweeper Grid */}
        <div className="win98-inset p-1 bg-neutral-400">
          <div className="grid grid-cols-9 gap-0.5">
            {board.map((row, y) =>
              row.map((cell, x) => {
                let cellContent = '';
                if (cell.isRevealed) {
                  if (cell.hasMine) {
                    cellContent = '💣';
                  } else if (cell.neighborMines > 0) {
                    cellContent = cell.neighborMines.toString();
                  }
                } else if (cell.isFlagged) {
                  cellContent = '🚩';
                }

                const cellRevealedStyle = cell.isRevealed
                  ? 'border border-neutral-400 bg-neutral-300'
                  : 'win98-outset bg-neutral-200 cursor-pointer active:border-t-neutral-400 active:border-l-neutral-400';

                return (
                  <button
                    key={`${x}-${y}`}
                    onClick={() => revealCell(x, y)}
                    onContextMenu={(e) => flagCell(e, x, y)}
                    className={`w-7 h-7 flex items-center justify-center text-[11px] select-none font-bold outline-hidden ${cellRevealedStyle}`}
                    disabled={gameState === 'won' || gameState === 'lost'}
                  >
                    <span className={cell.isRevealed ? getNumberColor(cell.neighborMines) : 'text-red-700 font-extrabold'}>
                      {cellContent}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Info panel */}
        <div className="mt-3 text-[10px] text-neutral-600 font-bold text-center">
          Left-Click: Reveal • Right-Click: Flag Mine
          {gameState === 'won' && (
            <div className="text-emerald-700 font-extrabold text-xs mt-1 animate-bounce flex items-center justify-center gap-1">
              <Trophy size={11} /> You Sweeped it! 😎
            </div>
          )}
          {gameState === 'lost' && (
            <div className="text-red-700 font-extrabold text-xs mt-1">
              💥 BOOM! Try again... 😵
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
