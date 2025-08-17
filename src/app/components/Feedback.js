"use client";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";

function Feedback() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -330, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 330, behavior: "smooth" });
    }
  };
  return (
    <div className=" w-full py-12 mt-16 flex flex-col gap-12   ">
      <h2 className=" w-full text-center text-3xl font-medium text-white ">
        {" "}
        Student feedback{" "}
      </h2>
      <div ref={scrollRef} className="px-6 my-scrollable-div w-full flex gap-5 overflow-x-auto ">
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
        <FeedbackCard />
      </div>
      <div className=" hidden md:flex w-full justify-between px-6 items-center " >
        <button
          onClick={() => scrollLeft()}
          className="text-white bg-primary px-2 py-2 rounded-3xl"
        >
         <ChevronLeft />
        </button>
        <button
          onClick={() => scrollRight()}
          className="text-white bg-primary px-2 py-2 rounded-3xl"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

function FeedbackCard() {
  return (
    <div className="flex border-[1px] border-bg flex-col justify-between min-w-64 w-64 h-80 py-8 p-3 rounded-lg bg-primary text-white ">
      <MessageSquareQuote size={35} className="text-white" />
      <p className=" line-clamp-6  text-sm font-extralight ">
        {" "}
        I must explain to you how all this mistaken . Tdea of denouncing
        pleasure and praising pain was born and I will give you a complete
        account of the system and expound{" "}
      </p>
      <h2 className=" font-medium text-lg ">Sayah abdelilah</h2>
    </div>
  );
}

export default Feedback;
