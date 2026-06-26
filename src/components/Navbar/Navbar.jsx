import React from "react";
import Logo from "../../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from "./DarkMode";


const menu = [
  {
    id:1,
    name:"Home",
    link:"/#"
  },
    {
    id:2,
    name:"About",
    link:"/#"
  },

    {
    id:3,
    name:"Contacts",
    link:"/#"
  },
    





]




const Navbar = () => {
  return (
    <div className=" fixed top-0 left w-full shadow-md bg-white dark:bg-gray-900 dark:text-white duration-20  z-40">
      {/*upper Navbar */}
      <div className=" py-2">
        <div className="container flex justify-between items-center">
          <div>
            <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2">
              <img src={Logo} alt="Logo" className="w-10 uppercase" />
              Foodie
            </a>
          </div>
          {/* Search bar and order button */}
          <div className="flex justify-between items-center sm:gap-4 gap-2">
            {/*Dark Mode Switch */}

            <div>
              <DarkMode/>
            </div>

              <div className=" flex justify-center">
 
        <ul className="sm:flex hidden items-center gap-4">
          {menu.map((data)=>(
            <li key={data.id}>
              <a href={data.link} className="inline-block px-4 hover:text-primary duration-200">{data.name}</a>
            </li>
          ))}


        



        </ul>




      </div>

            <button
              onClick={() => handleOrderPopup()}
              className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group hover:scale-105"
            >
              <span className=" hidden sm:block transition-all duration-200">
                Order
              </span>
              <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer " />
            </button>
           

          </div>
          {/* order button */}
        </div>
      </div>

    
    
    </div>
  );
};

export default Navbar;
