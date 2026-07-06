import React from "react";
import Button from "../Components/Button";

const NavBar = () => {
  return (
    <div>
      <section className="flex justify-between bg-[#f8f7f4] px-9 h-16 items-center">
        <h1 className="cursor-pointer font-bold text-lg">MyPortfolio</h1>

        <ul className="flex gap-16 cursor-pointer font-semibold">
          <li className="hover:border-b-2 pb-1 duration-200">Home</li>
          <li className="hover:border-b-2 pb-1 duration-200">About</li>
          <li className="hover:border-b-2 pb-1 duration-200">Contact</li>
        </ul>

        <Button name="Lets Talk" url="https://www.linkedin.com/in/shoaib-jamali-3698253a6"/>
      </section>
    </div>
  );
};

export default NavBar;
