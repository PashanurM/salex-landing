'use client';

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useRouter } from "next/navigation";

const SalexBanner = () => {
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="p-4 my-container">
      <div className="md:flex md:flex-col md:gap-6 md:mb-6">
        <div
          className="flex items-start justify-start md:w-193.75 w-[256px]"
          data-aos="fade-up"
          data-aos-delay="500">
          <h2 className="text-[#3D246A] dark:text-[#E1DCE6] md:text-[40px] text-[22px] font-bold montserrat">
            <span className="text-[#5B2E91] dark:text-[#E1DCE6] text-[26px] md:text-[46px]">
              SaleX
            </span>{" "}
            – Rəqəmsal Satışın Yeni Gücü
          </h2>
        </div>

        <div className="flex items-start mt-3 md:w-170.25 justify-start w-[256px]">
          <h2 className="font-normal md:text-[22px] dark:text-[#E1DCE6] text-base md:leading-[140%] text-[#3D246A] openSans">
            SaleX, Süni intellekt əsaslı rəqmsal satış meneceri{" "}
            <span className="font-semibold md:text-[22px] dark:text-[#E1DCE6]">
              Selnaz
            </span>{" "}
            vasitəsilə <br className="hidden md:inline dark:text-[#E1DCE6]" />
            veb sayta və rəqəmsal platformalara daxil olan istifadəçiləri real
            <br className="hidden md:inline dark:text-[#E1DCE6]" />
            müştəriyə çevirir.
          </h2>
        </div>
      </div>

      <div className="montserrat flex gap-2.5 items-center mt-4">
        <h2 className="font-semibold text-lg md:text-[22px] dark:text-[#E1DCE6] text-[#3D246A]">
          Satışlarını Artırmağa
        </h2>
        <button
          className="bg-[#3D246A] dark:bg-[#E1DCE6] dark py-3 px-6 cursor-pointer dark:text-[#3D246A] rounded-3xl text-white text-base font-semibold"
          type="button"
          style={{ zIndex: 10, position: "relative" }}
          onClick={() => {
            router.push("/suggestions");
          }}>
          Başla
        </button>
      </div>
    </div>
  );
};

export default SalexBanner;