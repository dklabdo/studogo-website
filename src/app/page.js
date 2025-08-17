"use client";
import React, { useContext, useEffect } from "react";

import { NextIntlClientProvider } from "next-intl";
import { AppContext } from "./Provider/AppProvider";
import Aos from "aos";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Section1 from "./components/Section1";
import Join from "./components/Join";
import Feature from "./components/Feature";
import Feedback from "./components/Feedback";
import Courses from "./components/Courses";
import Footer from "./components/Footer";

function page() {
  const { locale, messages } = useContext(AppContext);
  useEffect(() => {
    Aos.init();
  }, []);
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div dir={locale === "fr" ? "ltr" : "rtl"} className=" w-full overflow-x-hidden  h-dvh   ">
        <Nav />
        <div className=" w-full gap-4 mt-20 flex flex-col  ">
          <Hero />
          <Section1/>
          <Join/>
          <Feature/>
          <Feedback/>
          <Courses/>
          <Footer/>
        </div>
      </div>
    </NextIntlClientProvider>
  );
}

export default page;
