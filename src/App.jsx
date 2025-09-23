import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Navbar from "./components/NavBar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";

const fetchPlayers = async () => {
  const res = await fetch("./players.json");
  return res.json();
};

const playerPromise = fetchPlayers();
function App() {
  const [availableBalance, setavailableBalance] = useState(6000000);
  const [toggle, setToggle] = useState(true);

  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className="md:px-17 flex items-center justify-between mt-4">
        <h1 className="text-2xl font-bold">Available Players</h1>
        <div className="flex border-1 rounded-2xl text-xl">
          <button
            onClick={() => setToggle(true)}
            className={`cursor-pointer rounded-l-2xl border-r-0 px-10  ${
              toggle === true ? "bg-green-100" : ""
            } dark:${toggle === true ? "bg-black" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`cursor-pointer p-4 px-10 rounded-r-2xl border-l-0 ${
              toggle === false ? "bg-green-100" : ""
            } dark:${toggle === false ? "bg-black" : ""}`}
          >
            Selected({})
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
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers></SelectedPlayers>
      )}
    </>
  );
}

export default App;
