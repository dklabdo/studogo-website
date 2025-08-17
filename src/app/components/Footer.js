import Link from "next/link";
import React from "react";

function Footer() {
  return (
    <div className=" pt-12 w-full       py-20 flex flex-col gap-20 justify-center items-center bg-primary text-white px-5 ">
      <div className="gap-3 md:flex items-start  md:gap-20  lg:gap-52  ">
        <div className=" text-left md:py-24 lg:py-1   md:w-1/2 h-full ">
          <h2 className="text-2xl uppercase my-8 font-bold">STUDIGO </h2>
          <p className="text-xs">
          Intégrez des QR codes intelligents à vos afchages et ofrez une expérience interactive, mesurable et innovante.


          </p>
        </div>
        <div className="pt-20 md:pt-0 flex flex-col lg:flex-row md:gap-24 gap-5 ">
          <div className="flex gap-20 md:w-1/2">
            <div className=" flex flex-col  text-left   w-1/3">
              <h3 className="font-bold text-lg my-4">navigation </h3>
              <Link  className="text-base font-thin my-1 " href="/home">
                Home{" "}
              </Link>
              <Link className="text-base font-thin my-1 " href="/Category">
                Category{" "}
              </Link>
              <Link className="text-base font-thin my-1 " href="/#AboutUs">
                aboutus{" "}
              </Link>
              <Link className="text-base font-thin my-1 " href="/#contact">
                Contactus{" "}
              </Link>
              <Link className="text-base font-thin my-1 " href="/admin">
                Admin{" "}
              </Link>
            </div>
            <div className="flex flex-col  text-left  w-1/3">
              <h3 className="font-bold text-lg my-4">Licences </h3>
              <a className="text-base font-thin my-1 " href="">
                Privacy Policy{" "}
              </a>
              <a className="text-base font-thin my-1 " href="">
                Copyright{" "}
              </a>
            </div>
          </div>
          <div className="flex flex-col text-left  my-4 md:my-0">
            <h3 className="font-bold text-lg my-4">Contacts </h3>
            <a className="text-base font-thin my-1 " href="">
              {" "}
              (406) 555-0120
            </a>
            <a className="text-base font-thin my-1 " href="">
              hey@gmail.com
            </a>
            <a className="text-base font-thin my-1 " href="">
              Sidi Bel Abbes
            </a>
          </div>
        </div>
      </div>
      <p className="font-extralight text-center text-nowrap">
        Developed by k-linker agency
        <br />
        all right reserved for studigo 2025 &copy;{" "}
      </p>
    </div>
  );
}

export default Footer;
