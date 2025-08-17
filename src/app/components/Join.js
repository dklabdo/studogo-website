import { FileCode2, FileText, Play } from "lucide-react";
import React from "react";

function Join() {
  return (
    <div className=" w-full flex flex-col items-center justify-center  md:p-5  ">
      <div className="z-20 w-full    lg:hidden rounded-2xl scale-95 bg-[#1C1718]   ">
        <div className="w-full py-5 px-3 rounded-xl flex flex-col items-center bg-bg   ">
          <p className=" text-sm mt-4 ">STEP ONE</p>
          <h2 className="uppercase text-xl  text-center ">
            Shoose the server that you want to get resources form
          </h2>
          <div className=" w-full justify-center py-10 flex gap-4  ">
            <div className="flex justify-center items-center w-14 text-white h-14 rounded-full bg-[#1C1718] ">
              <FileText />
            </div>
            <div className="flex justify-center items-center w-14 text-white h-14 rounded-full bg-[#1C1718] ">
              <Play />
            </div>
            <div className="flex justify-center items-center w-14 text-white h-14 rounded-full bg-[#1C1718] ">
              <FileCode2 />
            </div>
          </div>
        </div>
      </div>
      <div className="scale-95 justify-center items-center w-full lg:w-[70%] h-full rounded-xl bg-primary flex flex-col  py-12 px-3 ">
        <p className=" text-sm  ">STEP TWO</p>
        <h2 className=" text-2xl uppercase text-center font-light text-black  ">
          {" "}
          Start learning with studigo{" "}
        </h2>
        <form className=" flex mt-6 bg-bg px-4 py-3 rounded-3xl  w-[90%] ">
          <input
            type="text"
            placeholder="Enter the server id"
            className=" w-full bg-bg outline-none text-black "
          />
          <button className=" bg-primary text-white px-4 py-2 rounded-xl ">
            {" "}
            GO{" "}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Join;
