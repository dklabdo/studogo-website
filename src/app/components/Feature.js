import { CircleCheckBig } from "lucide-react";
import Image from "next/image";
import React from "react";

function Feature() {
  return (
    <div className=" w-full md:flex-row flex-col gap-10 flex items-center px-4 lg:px-24 pt-28 pb-6  ">
      <div className="w-full  md:w-[40%]  ">
        <Image
          src="/feature.svg"
          width={450}
          height={300}
          alt="Feature Image"
          className="w-[400px] scale-95 object-cover rounded-xl"
        />
      </div>
      <div className=" w-full md:w-[60%] ">
        <h2 className="text-lg lg:text-2xl uppercase text-bg font-light " >
          {" "}
          Get your learning space for free connect with your university and
          boost your prododtivity{" "}
        </h2>
        <ul className=" flex flex-col gap-3 py-3  " >
            <li className="text-white text-sm md:text-base flex gap-2 items-center " > <CircleCheckBig size={22} className="text-primary" /> verify new updates </li>
            <li className="text-white text-sm md:text-base flex gap-2 items-center " > <CircleCheckBig size={22} className="text-primary" /> verify new updates </li>
            <li className="text-white text-sm md:text-base flex gap-2 items-center " > <CircleCheckBig size={22} className="text-primary" /> verify new updates </li>
        </ul>
        <button className="mt-2 py-2 px-4 rounded-md text-black bg-primary  " > Start now </button>
      </div>
    </div>
  );
}

export default Feature;
