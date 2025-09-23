import React, { useState } from "react";
import { FaUserAlt } from "react-icons/fa";
import { FaRegFlag } from "react-icons/fa";

const Playercart = ({ player, setavailableBalance, availableBalance }) => {
  const [selected, setSelected] = useState(false);

  const handleMoneyError = (player) => {
    if (availableBalance < player.price) {
      alert("Insuffiecient Balance");
      return;
    }
    setSelected(true);
    setavailableBalance(availableBalance - player.price);
  };

  return (
    <div className="card bg-base-100  shadow-sm p-4">
      <figure>
        <img
          className="w-full h-50 md:h-60 lg:h-100 object-cover rounded-2xl"
          src={player.image}
          alt="Shoes"
        />
      </figure>
      <h1 className="flex gap-2 font-bold mt-4 px-5 items-center">
        <FaUserAlt /> <span className="text-2xl ">{player["player-name"]}</span>
      </h1>
      <div className="card-body space-y-3 text-xl">
        <div className="flex justify-between border-b-[1px]">
          <div className="flex gap-2 items-center">
            <FaRegFlag />
            <h3>{player["player-country"]}</h3>
          </div>
          <button className="btn text-xl">{player["playing-role"]}</button>
        </div>
        <div className="flex justify-between">
          <span className="text-xl font-bold ">Ratings</span>
          <span>5</span>
        </div>

        <div className="flex justify-between">
          <div>
            <h2 className="text-xl font-bold">Batting</h2>
          </div>
          <div>
            <p>{player["batting-style"]}</p>
          </div>
        </div>
        <div className="flex justify-between">
          <span className="text-xl font-bold">Bowling</span>
          <span>{player["bowling-style"]}</span>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xl font-bold">Price: ${player.price}</p>
          </div>
          <button
            disabled={selected}
            onClick={() => {
              handleMoneyError(player);
            }}
            className="btn"
          >
            {selected === true ? "Selected" : "Choose Player"}{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Playercart;
