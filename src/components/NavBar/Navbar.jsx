import React from "react";
import navImg from "../../assets/logo.png";
const Navbar = ({ availableBalance }) => {
  return (
    <div className="navbar sticky top-0 z-30  bg-base-100 shadow-sm md:px-20 mt-4 md:text-2xl">
      {/* Left Section (Logo) */}
      <div className="flex-1">
        <img src={navImg} alt="logo" />
      </div>

      {/* Right Section */}
      <div className="flex-none ">
        {/* 🔹 Mobile Menu (3-dot / hamburger) */}
        <div className="flex-none md:hidden">
          <ul className="menu menu-horizontal px-1 items-center gap-1.5">
            <li>
              <button className="btn text-xl">{availableBalance} Coins</button>
            </li>
            <li>
              <details>
                <summary>Parent</summary>
                <ul className="text-white">
                  <li>
                    <h1>Home</h1>
                  </li>
                  <li>
                    <a>Fixture</a>
                  </li>
                  <li>
                    <h1>Teams</h1>
                  </li>
                  <li>
                    <a>Schedules</a>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>

        {/* 🔹 Desktop Menu */}
        <div className="hidden md:flex gap-4 items-center">
          <h3>Home</h3>
          <h3>Fixture</h3>
          <h3>Teams</h3>
          <h3>Schedules</h3>
          <button className="btn text-2xl">{availableBalance} Coins</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
