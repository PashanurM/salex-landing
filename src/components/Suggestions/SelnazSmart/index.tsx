'use client';

import React from "react";
import Image from "next/image";
import { useTheme } from "../../ThemeProvider";

interface TariffItem {
  id: number;
  text: string;
}

interface SelnazSmartData {
  id: number;
  title: string;
  price: string;
  items: TariffItem[];
}

const SelnazSmart = () => {
  const handleSelect = (tariffName: string) => {
    const phone = "994558996649";
    const text = `Salam! Mən ${tariffName} paketi seçmək istəyirəm.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  };

  const selnazSmart: SelnazSmartData = {
    id: 1,
    title: "Selnaz Smart",
    price: "128 AZN / aylıq",
    items: [
      { id: 1, text: "3 kanalda qarşılanma (veb, IG, WhatsApp)" },
      { id: 2, text: "Davranış əsaslı yönləndirmə" },
      { id: 3, text: "Kampaniya və təklif avtomatlaşdırması" },
      { id: 4, text: "CRM inteqrasiyası avtomatik follow-up" },
      { id: 5, text: "Müştəri segmentasiyası" },
      { id: 6, text: "Həftəlik analitik hesabat" },
    ],
  };

  const { theme } = useTheme();
  
  return (
    <div className="h-full p-4 md:p-0">
      <div className="border p-8 md:w-97.25 border-white/20 
                     bg-white/10 backdrop-blur-md 
                     shadow-[0_4px_20px_rgba(0,0,0,0.08)] 
                     rounded-[20px] h-full min-h-120 md:min-h-125
                     hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] 
                     transition-all duration-300 flex flex-col">
        
        <h2 className="font-bold text-[#3D246A] dark:text-[#E1DCE6] text-2xl montserrat">
          {selnazSmart.title}
        </h2>
        
        <div className="mt-6 grow">
          <div className="flex flex-col gap-3 text-[#3D246A] h-full">
            {selnazSmart.items.map((item) => (
              <div key={item.id} className="flex gap-1 items-start">
                <Image
                  src={
                    theme === "dark"
                      ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755249479/material-symbols_done-rounded_di9fzx.svg"
                      : "/images/material-symbols_done-rounded.svg"
                  }
                  alt="checkmark"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-1 shrink-0"
                />
                <h2 className="font-normal dark:text-[#E1DCE6] text-base openSans">
                  {item.text}
                </h2>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-auto pt-7">
          <div className="montserrat">
            <h2 className="font-semibold text-lg dark:text-[#E1DCE6] text-[#4200BA]">
              <span className="text-[#4200BA] text-2xl font-semibold dark:text-[#E1DCE6]">
                128
              </span>{" "}
              AZN / aylıq
            </h2>
          </div>
          
          <div className="montserrat mt-4">
            <button
              className="bg-[#3D246A] dark:bg-[#E1DCE6] dark:text-[#3D246A] 
                       py-3 px-18.75 w-full rounded-3xl text-white md:text-xl 
                       hover:bg-[#5B2E91] transition-colors duration-300"
              onClick={() => handleSelect(selnazSmart.title)}>
              İNDİ ƏLDƏ ET
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelnazSmart;