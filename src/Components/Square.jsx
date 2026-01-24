import { useState } from "react";

const Square = () => {
  const [value, setValue] = useState(null);
  const handleClick = () => {
    setValue("X");
  };
  return (
    <button
      onClick={handleClick}
      className="bg-white border border-gray-300 h-12 w-12 m-1 leading-9 text-lg rounded-md"
    >
      {value}
    </button>
  );
};

export default Square;
