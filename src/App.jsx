import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Navbar from "./components/NavBar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const fetchPlayers = async () => {
  const res = await fetch("./players.json");
  return res.json();
};

const playerPromise = fetchPlayers();
function App() {
  const [availableBalance, setavailableBalance] = useState(60000000);
  const [toggle, setToggle] = useState(true);
  const [selectedPlayer, setSelectedPlayer] = useState([]);
  const removePlayer = (rplayer) => {
    const remainingPlayer = selectedPlayer.filter(
      (player) => player.id !== rplayer.id
    );
    setSelectedPlayer(remainingPlayer);
    setavailableBalance(availableBalance + rplayer.price);
  };

  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className="md:px-17 md:flex items-center justify-between mt-4">
        <h1 className="md:text-2xl font-bold">
          {toggle === true
            ? "Available Players"
            : `Selected Players:${selectedPlayer.length}/6 `}
        </h1>
        <div className="flex border-1 rounded-2xl text-xl">
          <button
            onClick={() => setToggle(true)}
            className={`cursor-pointer rounded-l-2xl border-r-0 px-4 md:px-10 w-1/2 ${
              toggle === true ? "bg-green-100" : ""
            } dark:${toggle === true ? "bg-black" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`cursor-pointer p-4 px-4 md:px-10 rounded-r-2xl border-l-0 ${
              toggle === false ? "bg-green-100" : ""
            } dark:${toggle === false ? "bg-black" : ""}`}
          >
            Selected({selectedPlayer.length})
          </button>
        </div>
      </div>
      {toggle === true ? (
        <Suspense
          fallback={<span className="loading loading-bars loading-xs"></span>}
        >
          <AvailablePlayers
            playerPromise={playerPromise}
            setavailableBalance={setavailableBalance}
            availableBalance={availableBalance}
            selectedPlayer={selectedPlayer}
            setSelectedPlayer={setSelectedPlayer}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <>
          <SelectedPlayers
            selectedPlayer={selectedPlayer}
            removePlayer={removePlayer}
          ></SelectedPlayers>
          <button
            onClick={() => setToggle(true)}
            className="btn text-3xl p-8 flex mx-auto rounded-2xl mt-10"
          >
            Add More Player
          </button>
        </>
      )}

      <ToastContainer />
    </>
  );
}

export default App;
