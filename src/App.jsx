import { useState } from "react";
import Square from "./Components/Square";

const Board = ({ squares, xIsNext, onPlay }) => {
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }
  const handleClick = (i) => {
    const nextSquare = squares.slice();
    // if square have any value then it will return empty
    if (squares[i] || winner) {
      return;
    }
    //Conditioning for next point
    if (xIsNext) {
      nextSquare[i] = "X";
    } else {
      nextSquare[i] = "O";
    }
    onPlay(nextSquare);
  };
  return (
    <div className="bg-gray-200 p-4 rounded-lg content-center  inline-block">
      <div className="mb-4 text-lg font-medium">{status}</div>
      <div className="flex justify-center">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="flex justify-center">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="flex justify-center">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </div>
  );
};

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [xIsNext, setXisNext] = useState(true);

  const currentSquares = history[history.length - 1];

  // handling play function
  const handlePlay = (nextSquare) => {
    setXisNext(!xIsNext);
    setHistory([...history, nextSquare]);
  };

  // Rendering game history buttons
  const gameHistory = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button
          className="text-blue-500 underline"
          onClick={() => {
            setHistory(history.slice(0, move + 1));
            setXisNext(move % 2 === 0);
          }}
        >
          {description}
        </button>
      </li>
    );
  });

  const resetButton = () => {
    setHistory([Array(9).fill(null)]);
    setXisNext(true);
  };

  return (
    <div className="flex justify-center mt-5 gap-10">
      <div>
        <button
          onClick={resetButton}
          className="text-blue-500 underline cursor-pointer  hover:text-red-500"
        >
          Reset Game
        </button>
      </div>
      <div>
        <Board squares={currentSquares} xIsNext={xIsNext} onPlay={handlePlay} />
      </div>
      <div>
        <h2 className="font-semibold">Game History</h2>
        <ol>{gameHistory}</ol>
      </div>
    </div>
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
