import React from "react";
import SelectedCart from "../SelectedCart/SelectedCart";

const SelectedPlayers = ({ selectedPlayer, removePlayer }) => {
  // console.log(selectedPlayer);
  return selectedPlayer.map((playerData) => (
    <SelectedCart
      key={playerData.id}
      playerData={playerData}
      removePlayer={removePlayer}
    ></SelectedCart>
  ));
};

export default SelectedPlayers;
