const Square = ({ value, onSquareClick }) => {
  return (
    <button
      onClick={onSquareClick}
      className="bg-white border border-gray-300 h-12 w-12 m-1 leading-9 text-lg rounded-md"
    >
      {value}
    </button>
  );
};

export default Square;
