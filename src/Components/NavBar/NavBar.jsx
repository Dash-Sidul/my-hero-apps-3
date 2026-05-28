import React from "react";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { useState } from "react";

const NavBar = () => {
    const [toggle, setToggle] = useState(false)
    const [active, setActive] = useState("")
  return (
    <div className="shadow-xl pb-2">
        <div className=" md:flex relative justify-between md:items-center w-11/12 mx-auto mt-4">
         <div className="md:hidden">
          <p onClick= { () => setToggle(!toggle)}>
            <CiMenuBurger></CiMenuBurger>
          </p>
          <div className={`  flex flex-col ${toggle === true ? 'top-10': '-top-50'}`}>
            <Link onClick={() => setActive("home")} className={`${active === "home" ? 'text-blue-600 underline' : ''}`}>Home</Link>
            <Link onClick={() => setActive("apps")} className={`${active === "apps" ? 'text-blue-600 underline' : ''}`}>Apps</Link>
            <Link>Installation</Link>
          </div>
        </div>
      <div className="flex  items-center gap-2">
        {/* <div className="md:hidden">
          <p onClick= { () => setToggle(!toggle)}>
            <CiMenuBurger></CiMenuBurger>
          </p>
          <div className={`absolute flex flex-col ${toggle === true ? 'top-10': '-top-50'}`}>
            <Link>Home</Link>
            <Link>Apps</Link>
            <Link>Installation</Link>
          </div>
        </div> */}
        <div className="w-9">
          <img src={logo} alt="" />
        </div>

        <h1 className="bg-gradient-to-r from-blue-700 to-purple-500 bg-clip-text text-transparent cursor-pointer font-semibold">HERO.IO</h1>
        {/* <div className="md:hidden">
          <p>
            <CiMenuBurger></CiMenuBurger>
          </p>
          <div>
            <Link>Home</Link>
            <Link>Apps</Link>
            <Link>Installation</Link>
          </div>
        </div> */}
      </div>
      <div className="hidden relative md:flex gap-4">
        <Link onClick={() => setActive("home")} className={`${active === "home" ? 'text-blue-600 underline' : ''} text-xl font-semibold `}>Home</Link>
        <Link to="/apps" onClick={() => setActive("apps")} className={`${active === "apps" ? 'text-blue-600 underline' : ''} text-xl font-semibold `}>Apps</Link>
        <Link to="install" onClick={() => setActive("install")} className={`${active === "install" ? 'text-blue-600 underline' : ''} text-xl font-semibold`}>Installation</Link>
      </div>
      <div className="">
        <Link to="https://github.com/dashboard">
          <button className="flex gap-2 cursor-pointer justify-center items-center px-4 py-2 rounded text-white font-medium bg-gradient-to-r from-blue-700 to-purple-500 hover:opacity-90 transition ">
            {" "}
            <FaGithub ></FaGithub> Contribute
          </button>
        </Link>
      </div>
    </div>
    </div>
  );
};

export default NavBar;
