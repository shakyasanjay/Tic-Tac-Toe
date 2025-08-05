import { useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button
      onClick={onSquareClick}
      className="w-12 h-12 border text-lg font-bold flex items-center justify-center hover:bg-gray-100 transition"
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (!squares.includes(null)) {
    status = "Draw!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      <div className="mb-3 font-semibold">{status}</div>
      <div className="grid grid-cols-3 gap-0">
        {squares.map((val, i) => (
          <Square key={i} value={val} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [likes, setLikes] = useState(0);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winner = calculateWinner(currentSquares);
  const isDraw = !winner && !currentSquares.includes(null);
  const gameOver = winner || isDraw;

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function handleRestart() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    setLikes(0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button
          className="text-blue-600 underline hover:text-blue-800"
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="flex flex-col md:flex-row items-start gap-8 p-4">
      <div>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        {gameOver && (
          <div className="mt-4 border-t pt-4">
            <h3 className="text-lg font-medium mb-2">
              {winner ? `🎉 ${winner} wins!` : "🤝 It's a draw!"}
            </h3>
            <button
              onClick={() => setLikes(likes + 1)}
              className="mr-2 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded"
            >
              👍 Like ({likes})
            </button>
            <button
              onClick={handleRestart}
              className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded"
            >
              🔁 Restart Game
            </button>
          </div>
        )}
      </div>
      <div>
        <h3 className="font-semibold mb-2">Moves</h3>
        <ol className="list-disc pl-4 space-y-1">{moves}</ol>
      </div>
    </div>
  );
}
