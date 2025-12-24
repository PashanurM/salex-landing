'use client';

import React from "react";
import Image from "next/image";
import { useTheme } from "../../ThemeProvider";

const SalexCRM = () => {
  const { theme } = useTheme();
  
  const listItems = [
    "Müştəriyə fərdi təklif göndər",
    "Satınalma ehtimalını 3x artır",
    "Aktiv müştəri bazasını genişləndir",
    "Satış sonrası əlaqəni gücləndir"
  ];

  return (
    <div className="p-4 mb-18.5 my-container">
      <div className="text-[#3D246A] md:flex md:flex-row-reverse md:items-start md:justify-between md:max-w-403.25 md:container md:mx-auto md:gap-25">
        {/* Sol tərəf: Mətn və list */}
        <div className="md:w-1/2 md:flex md:flex-col md:mt-[94.27px]">
          <h2 className="font-bold montserrat text-[22px] md:text-[24px] dark:text-[#E1DCE6]">
            Hər müştəriyə fərdi yanaşma{" "} <br />
            <span className="font-bold text-3xl">Selnaz CRM ilə...</span>
          </h2>
          <div className="mt-4.5 mb-6">
            <p className="font-normal text-base openSans dark:text-[#E1DCE6]">
              Selnaz, hər istifadəçi fəaliyyətini izləyərək onları real zamanlı
              olaraq profilə çevirir. Alış davranışları, kliklənmiş məhsullar,
              tərk edilmiş səbətlər və qarşılıqlı əlaqələr avtomatik olaraq CRM
              bazasına yazılır.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2">
            {listItems.map((item, index) => (
              <div key={index} className="flex gap-2 items-center">
                <Image
                  src={
                    theme === "dark"
                      ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755249479/material-symbols_done-rounded_di9fzx.svg"
                      : "/images/material-symbols_done-rounded.svg" // Local asset path
                  }
                  alt="checkmark"
                  width={20}
                  height={20}
                />
                <h2 className="font-normal text-base openSans dark:text-[#E1DCE6]">
                  {item}
                </h2>
              </div>
            ))}
          </div>
        </div>

        {/* Sağ tərəf: CRM şəkli */}
        <div className="mt-6 md:mt-0 md:w-153.25 flex justify-center md:justify-end">
          <div className="md:min-w-153.25 rounded-3xl w-full h-auto">
            <Image
              className="md:w-153.25 h-auto"
              src={
                theme === "dark"
                  ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755240936/Frame_7389_bpnj1u.png"
                  : "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755172761/Frame_7389_cyl5ah.png"
              }
              alt="CRM"
              width={613}
              height={400}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalexCRM;