import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <div className=" scale-95 gap-16  w-full flex-col lg:flex-row flex  items-center lg:h-[500px]  ">
      <div className="md:px-5 w-full lg:w-[55%] ">
        <div className="border-b-2 border-gray-200 pb-4 w-full ">
          <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl pl-2 text-white leading-[1.2] ">
            ALL YOUR LEARNING RESOURCES IN{" "}
            <span className="text-primary">ONE </span> <br />
            <span className="text-primary">PLATE-FORME</span>{" "}
            <span className="">
              {" "}
              <Image
                className="scale-95"
                src="/hero.png"
                width={150}
                height={50}
                alt="...."
              />{" "}
            </span>
          </h1>
        </div>
        <div className="pt-6 w-full flex-col md:flex-row flex justify-between items-center ">
          <button className="py-[10px] justify-between w-full md:w-fit font-medium hover:bg-bg hover:text-black transition cursor-pointer rounded-md px-4 border-2 border-bg text-bg  flex items-center gap-4 ">
            Start learning
            <div className=" min-w-10 min-h-10 rounded-full bg-primary flex justify-center items-center ">
              <h2 className="text-black ">GO</h2>
            </div>
          </button>
          <p className="text-gray-200 hidden md:block mt-1 font-light">
            {" "}
            We provide <br /> the best learning experiance{" "}
          </p>
        </div>
      </div>
      <div className=" gap-4 flex-col sm:flex-row flex justify-center w-full lg:w-[45%] ">
        <FirstCard />
        <SecondCard />
      </div>
    </div>
  );
}

function FirstCard() {
  return (
    <div className="lg:mt-[80px] relative w-full md:w-64 h-96 bg-bg rounded-xl ">
      <div className="flex absolute left-3 top-16 flex-col -space-y-2">
        <h2 className="font-medium text-3xl lg:text-2xl ">200+</h2>
        <p className=" font-light  text-md "> Resources </p>
      </div>
      <div>
        <Image
          className=" absolute right-0 bottom-0 "
          src="/hero1.png"
          alt="..."
          width={300}
          height={200}
        />
      </div>
    </div>
  );
}

function SecondCard() {
  return (
    <div className=" w-full md:w-64 relative h-96 bg-primary rounded-xl ">
      <div className=" p-2 pt-3 w-full ">
        <p className=" w-full text-lg text-gray-200 font-light   " >
          {" "}
          Are you wondering why she&apos;s smilling ?? <br /> mybe bescouse she
          use studigo{" "}
        </p>
      </div>
      <div className="w-full left-[75%] -translate-x-[55%] absolute bottom-0 " >
        <Image className="  " src="/hero2.png" width={220} height={200} alt="....." />
      </div>
    </div>
  );
}

export default Hero;
