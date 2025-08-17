"use client";
import {
  CalendarFold,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import React, { useRef } from "react";

function Courses() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
    }
  };
  return (
    <div className=" w-full  translate-y-4 bg-white flex flex-col   ">
      <div className="px-4 flex-col gap-5 w-full py-12 flex justify-between  ">
        <div>
          <h2 className=" text-3xl font-light text-black "> Courses </h2>
          <p className=" text-gray-500 text-sm ">
            {" "}
            Choose the course that you want to learn{" "}
          </p>
        </div>
        <button className=" bg-black w-fit  text-white px-4 py-2 rounded-md ">
          View all courses
        </button>
      </div>
      <div
        ref={scrollRef}
        className="px-3 pb-12 my-scrollable-div w-full flex gap-6 "
      >
        <CourseCard
          title="Introduction to Programming"
          description="Learn the basics of programming with Python."
          image="/course.png"
        />
        <CourseCard
          title="Web Development"
          description="Build modern websites using HTML, CSS, and JavaScript."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
        <CourseCard
          title="Data Science"
          description="Explore data analysis and machine learning techniques."
          image="/course.png"
        />
      </div>
      <div className="py-5 hidden md:flex w-full justify-between px-6 items-center ">
        <button
          onClick={() => scrollLeft()}
          className="text-white bg-black px-2 py-2 rounded-3xl"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => scrollRight()}
          className="text-white bg-black px-2 py-2 rounded-3xl"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

function CourseCard() {
  return (
    <div className="min-w-80  w-80 h-96 shadow-xl shadow-black/5 flex flex-col gap-3 rounded-lg ">
      <Image
        src="/course.png"
        width={300}
        height={220}
        alt="Course Image"
        className=" w-full h-40 object-cover rounded-t-lg "
      />
      <div className="flex flex-col justify-between h-full p-3 ">
        <div className="flex flex-col gap-2">
          <h3 className=" text-lg font-semibold "> Course Title </h3>
          <p className="line-clamp-4 text-gray-600 text-sm ">
            {" "}
            Course description goes here. It should be concise and informative.{" "}
          </p>
        </div>
        <p className=" text-sm flex items-center gap-1 text-gray-700 ">
          {" "}
          <CalendarFold
            size={18}
            className="text-primary my-2"
          /> 18/08/2024{" "}
        </p>
      </div>
    </div>
  );
}

export default Courses;
