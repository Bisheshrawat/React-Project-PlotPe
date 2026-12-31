//import React from 'react'
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <div>
      <header className="bg-slate-200 shadow-md">
        <div className=" flex justify-between items-center max-w-6xl mx-auto p-3">
          <Link>
            <h1 className="font-bold text-sm sm:text-xl flex flex-wrap">PlotPe</h1>
          </Link>
          <input type="text" placeholder="Search..." />
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>SignIn</li>
          </ul>
        </div>
      </header>
    </div>
  );
}
