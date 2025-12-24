'use client';

import React from "react";
import Image from "next/image";
import { useTheme } from "../../ThemeProvider";

const SalexAnalytics = () => {
  const { theme } = useTheme();
  
  return (
    <div className="p-4 mb-18.5 my-container">
      <div className="text-[#3D246A] flex flex-col md:flex-row md:items-start md:justify-between md:max-w-403.25 md:container md:mx-auto md:gap-25">
        {/* Mətn və siyahı (solda desktopda, üstdə mobil) */}
        <div className="md:w-1/2">
          <h2 className="font-bold montserrat text-[22px] dark:text-[#E1DCE6] md:text-[24px]">
            Rəqəmlər danışır
            <br />
            <span className="font-bold text-3xl">Selnaz Analitika ilə...</span>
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
            {[
              {
                text1: "Hansı mesaj daha çox satır?",
                text2: "Test et və tətbiq et"
              },
              {
                text1: "Hər klikin arxasında nə olduğunu",
                text2: "analiz et"
              },
              {
                text1: "ROI və kampaniya effektivliyini",
                text2: "real vaxtda ölç"
              },
              {
                text1: "Davranışa əsaslanan optimizasiya ilə",
                text2: "satışları artır"
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-2 items-start">
                <div className="mt-1">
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
                </div>
                <div className="flex flex-col">
                  <span className="font-normal text-base openSans dark:text-[#E1DCE6]">
                    {item.text1}
                  </span>
                  <span className="font-normal text-base openSans dark:text-[#E1DCE6]">
                    {item.text2}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Şəkil tərəfi (sağda desktopda, altda mobil) */}
        <div className="mt-6 md:mt-0 md:w-1/2 flex justify-center md:justify-end">
          <div className="md:min-w-153.25 w-full h-auto">
            <Image
              className="w-full h-auto"
              src={
                theme === "dark"
                  ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755240980/Frame_7389_1_m0rqiz.png"
                  : "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755172925/Frame_7389_vnqbnv.png"
              }
              alt="Analytics"
              width={613}
              height={400}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalexAnalytics;