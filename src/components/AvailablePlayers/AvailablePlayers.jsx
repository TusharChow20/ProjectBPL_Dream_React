import React, { use } from "react";

import Playercart from "../PlayerCard/Playercart";

const AvailablePlayers = ({
  playerPromise,
  setavailableBalance,
  availableBalance,
}) => {
  const playerData = use(playerPromise);
  // console.log(playerData);

  return (
    <div className="md:px-15 py-1 grid md:grid-cols-2 lg:grid-cols-3 ">
      {playerData.map((player) => (
        <Playercart
          player={player}
          setavailableBalance={setavailableBalance}
          availableBalance={availableBalance}
        ></Playercart>
      ))}
    </div>
  );
};

export default AvailablePlayers;
