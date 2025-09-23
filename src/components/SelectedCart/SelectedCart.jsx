import { MdDeleteForever } from "react-icons/md";
import React from "react";

const SelectedCart = ({ playerData, removePlayer }) => {
  const handleRemove = () => {
    removePlayer(playerData);
  };
  return (
    <div className="px-15 mt-5 shadow-sm p-4">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <img className="w-20 h-20 rounded-xl" src={playerData.image} alt="" />
          <div className="text-2xl">
            <h1 className="font-bold text-3xl">{playerData["player-name"]}</h1>
            <p>{playerData["playing-role"]}</p>
          </div>
        </div>
        <button onClick={handleRemove} className="cursor-pointer">
          <MdDeleteForever className="w-15 h-15" />
        </button>
      </div>
    </div>
  );
};

export default SelectedCart;
