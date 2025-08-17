"use client";
import { ChevronRight, Languages, LogOut, MenuIcon, X } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";

function Nav() {
  const [show, setshow] = useState(false);
  return (
    <div className="w-full z-30 max-w-screen m-0 p-0 fixed left-0 right-0 top-0 flex flex-col border-b-[.6px] border-gray-300 backdrop-blur-lg">
      <div className="w-full   flex items-center px-2 md:px-5 justify-between  h-20    ">
        <div>
          {" "}
          <Image src="/logo.svg" width={32} height={40} alt="...." />{" "}
        </div>
        <ul className=" hidden lg:flex pl-8 gap-6">
          <li className=" text-gray-300 hover:text-primary cursor-pointer ">
            Home
          </li>
          <li className=" text-gray-300 hover:text-primary cursor-pointer ">
            About
          </li>
          <li className=" text-gray-300 hover:text-primary cursor-pointer ">
            Services
          </li>
          <li className=" text-gray-300 hover:text-primary cursor-pointer ">
            Contact
          </li>
        </ul>
        <div className="items-center flex  gap-1 ">
          <button className="text-sm hidden lg:flex cursor-pointer font-light rounded-lg hover:bg-white hover:text-black px-3 py-2 text-white   gap-1 items-center  ">
            Login <LogOut size={17} />{" "}
          </button>
          <Menubar className="p-0 scale-90">
            <MenubarMenu className="bg-white">
              <MenubarTrigger className="p-0 bg-white">
                <button className="text-sm transition-all cursor-pointer font-light rounded-md text-black px-3 py-2  flex-row-reverse flex gap-1 items-center  ">
                  {" "}
                  <Languages size={16} />{" "}
                </button>
              </MenubarTrigger>
              <MenubarContent>
                <MenubarItem className={"cursor-pointer"}>English</MenubarItem>
                <MenubarSeparator />
                <MenubarItem className={"cursor-pointer"}>Arabic</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
          <button
            onClick={() => setshow(!show)}
            className="text-sm scale-90 bg-white lg:hidden transition-all cursor-pointer font-light rounded-md text-black px-2 py-2  flex-row-reverse flex gap-1 items-center  "
          >
            {" "}
            {show ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>
      {show && (
        <div className="max-w-screen w-full h-[200px] ">
          <ul className=" px-5 pt-5 flex  flex-col gap-3  ">
            <li className="flex group  justify-between text-gray-300 hover:text-primary cursor-pointer ">
              Home{" "}
              <ChevronRight
                size={22}
                className="text-gray-300 group-hover:text-primary "
              />
            </li>
            <li className="flex group justify-between text-gray-300 hover:text-primary cursor-pointer ">
              About{" "}
              <ChevronRight
                size={22}
                className="text-gray-300 group-hover:text-primary"
              />
            </li>
            <li className="flex group justify-between text-gray-300 hover:text-primary cursor-pointer ">
              Services{" "}
              <ChevronRight
                size={22}
                className="text-gray-300 group-hover:text-primary"
              />
            </li>
            <li className="flex group justify-between text-gray-300 hover:text-primary cursor-pointer ">
              Contact{" "}
              <ChevronRight
                size={22}
                className="text-gray-300 group-hover:text-primary"
              />
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Nav;
