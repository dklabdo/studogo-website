import { Book, BookOpen, Code, FileCode2, FileText, Play, TestTubeDiagonal } from "lucide-react";
import Image from "next/image";
import React from "react";

function Section1() {
  return (
    <div className="flex-col  md:flex-row w-full mt-6 flex relative gap-[2px]   ">
      <div className="hidden lg:block bg-bg w-full h-[250px] absolute top-0  "></div>

      <div className="z-20 p-4 rounded-r-2xl mt-[2px] bg-[#1C1718] w-full lg:w-[25%] h-[300px] ">
        <div className=" w-full rounded-xl bg-bg h-[230px]  ">
          <div className="pl-4 relative h-full  py-4 flex flex-col gap-10 ">
            <div className="pt-2 z-20 font-bold text-black ">
              <BookOpen size={22} className="mb-2" />
              <h2>
                Join our <br /> community
              </h2>
            </div>
            <button className="py-2 mt-4 z-30 hover:bg-primary hover:text-white  scale-95 px-4 rounded-xl w-fit bg-black text-primary ">
              {" "}
              Join now{" "}
            </button>
            <Image
              className="absolute bottom-0 right-1"
              src="/s1.png"
              width={225}
              height={120}
              alt="...."
            />
          </div>
        </div>
      </div>
      {/* -------------------------------- */}
      <div className="z-20 p-4 hidden lg:block rounded-2xl mt-[2px] bg-[#1C1718] min-w-[50%] w-[50%] lg:h-[300px] ">
        <div className="w-full py-4 px-3 rounded-xl flex flex-col items-center bg-bg h-[230px]  ">
            <p className=" text-sm mt-6 " >STEP ONE</p>
            <h2 className=" text-xl  text-center " >Shoose the server that you want to get resources form</h2>
            <div className=" w-full justify-center py-10 flex gap-4  " >
                <div className="flex justify-center items-center w-14 text-white h-14 rounded-full bg-[#1C1718] " >
                    <FileText />
                </div>
                <div className="flex justify-center items-center w-14 text-white h-14 rounded-full bg-[#1C1718] " >
                    <Play />
                </div>
                <div className="flex justify-center items-center w-14 text-white h-14 rounded-full bg-[#1C1718] " >
                    <FileCode2 />
                </div>
               
            </div>
        </div>
      </div>
      {/* -------------------------------- */}
      <div className="z-20 rounded-l-2xl p-5 mt-[2px] bg-[#1C1718] w-full lg:w-[25%] h-[300px] ">
        <div className="w-full flex flex-col rounded-xl  lg:h-[230px] ">
          <h2 className="text-xl mb-4 px-1 text-bg  "> Topics </h2>
          <div className=" flex gap-3 py-3 flex-wrap ">
            <div className="text-sm border-[1px] border-bg rounded-3xl text-bg px-5 py-2  ">
              {" "}
              Algorithmique{" "}
            </div>
            <div className="bg-primary text-sm text-white flex justify-center items-center px-2 rounded-3xl   ">
              {" "}
              <Code />{" "}
            </div>
            <div className="text-sm border-[1px] bg-bg rounded-3xl text-black px-5 py-2  ">
              {" "}
              Design{" "}
            </div>
            <div className="text-sm border-[1px] border-bg rounded-3xl text-bg px-5 py-2  ">
              {" "}
              Mecanique{" "}
            </div>
            <div className="text-sm border-[1px] border-bg rounded-3xl text-bg px-5 py-2  ">
              {" "}
              Chimie{" "}
            </div>
            <div className="bg-primary text-sm text-white flex justify-center items-center px-2 rounded-3xl   ">
              {" "}
              <TestTubeDiagonal />
            </div>
            <div className="block sm:hidden lg:hidden xl:block md:block text-sm border-[1px] bg-bg rounded-3xl text-black px-5 py-2  ">
              Génie electrique{" "}
            </div>
            <div className="block sm:hidden lg:hidden xl:block md:block text-sm border-[1px] bg-bg rounded-3xl text-black px-5 py-2  ">
              Pharmacie{" "}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section1;
