'use client';

import React from "react";
import Image from "next/image";
import { useTheme } from "../../ThemeProvider";

interface TariffItem {
  id: number;
  text: string;
}

interface SelnazProData {
  id: number;
  title: string;
  price: string;
  items: TariffItem[];
}

const SelnazPro = () => {
  const handleSelect = (tariffName: string) => {
    const phone = "994558996649";
    const text = `Salam! Mən ${tariffName} paketi seçmək istəyirəm.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  };

  const selnazPro: SelnazProData = {
    id: 1,
    title: "Selnaz Pro",
    price: "198 AZN / aylıq",
    items: [
      { id: 1, text: "Bütün kanallardan vahid mesaj idarəsi" },
      { id: 2, text: "Tam AI satış meneceri funksiyası" },
      { id: 3, text: "CRM + E-commerce + POS inteqrasiyası" },
      { id: 4, text: "Avtomatik e-mail / SMS kampaniyaları" },
      { id: 5, text: "White-label və komanda modulu" },
      { id: 6, text: "Müştəri segmentasiyası" },
      { id: 7, text: "Həftəlik analitik hesabat" },
    ],
  };

  const { theme } = useTheme();
  
  return (
    <div className="h-full p-4 md:p-0">
      <div className="border p-10 md:w-105 border-white/20 
                     bg-white/10 backdrop-blur-md 
                     shadow-[0_4px_20px_rgba(0,0,0,0.08)] 
                     rounded-3xl h-full min-h-130 md:min-h-137.5
                     hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] 
                     transition-all duration-300 flex flex-col">
        
        <h2 className="font-bold text-[#3D246A] dark:text-[#E1DCE6] text-3xl montserrat">
          {selnazPro.title}
        </h2>
        
        <div className="mt-7 grow">
          <div className="flex flex-col gap-3.5 text-[#3D246A] h-full">
            {selnazPro.items.map((item) => (
              <div key={item.id} className="flex gap-1.5 items-start">
                <Image
                  src={
                    theme === "dark"
                      ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755249479/material-symbols_done-rounded_di9fzx.svg"
                      : "/images/material-symbols_done-rounded.svg"
                  }
                  alt="checkmark"
                  width={24}
                  height={24}
                  className="w-6 h-6 mt-1 shrink-0"
                />
                <h2 className="font-normal dark:text-[#E1DCE6] text-base openSans">
                  {item.text}
                </h2>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-auto pt-8">
          <div className="montserrat">
            <h2 className="font-semibold text-xl dark:text-[#E1DCE6] text-[#4200BA]">
              <span className="text-[#4200BA] text-3xl font-bold dark:text-[#E1DCE6]">
                198
              </span>{" "}
              AZN / aylıq
            </h2>
          </div>
          
          <div className="montserrat mt-6">
            <button
              className="bg-[#3D246A] dark:bg-[#E1DCE6] dark:text-[#3D246A] 
                       py-4 px-18.75 w-full rounded-[28px] text-white text-xl font-semibold
                       hover:bg-[#5B2E91] transition-colors duration-300"
              onClick={() => handleSelect(selnazPro.title)}>
              İNDİ ƏLDƏ ET
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelnazPro;