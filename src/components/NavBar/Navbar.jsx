import React from "react";
import navImg from "../../assets/logo.png";
const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm md:px-20 mt-4">
      <div className="flex-1">
        <img src={navImg} alt="" />
      </div>
      <div className="flex gap-4">
        <h3>Home</h3>
        <h3>Fixture</h3>
        <h3>Teams</h3>
        <h3>Schedules</h3>
        <button className="btn">0 Coins</button>
      </div>
    </div>
  );
};

export default Navbar;
