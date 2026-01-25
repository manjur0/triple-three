import { useState } from "react";
import Square from "./Components/Square";

const Board = () => {
  const [squares, setSquare] = useState(Array(9).fill(null));

  const handleClick = () => {
    console.log("click");
    const nextSquare = squares.slice();
    nextSquare[0] = "X";
    setSquare(nextSquare);
  };
  return (
    <div>
      <div>
        <Square value={squares[0]} onSquareClick={handleClick} />
        <Square value={squares[1]} />
        <Square value={squares[2]} />
      </div>
      <div>
        <Square value={squares[4]} />
        <Square value={squares[5]} />
        <Square value={squares[6]} />
      </div>
      <div>
        <Square value={squares[7]} />
        <Square value={squares[8]} />
        <Square value={squares[9]} />
      </div>
    </div>
  );
};

export default Board;
