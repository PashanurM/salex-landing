'use client';

import React from "react";
import Image from "next/image";
import { useTheme } from "../ThemeProvider";
import { selnazSolutionsData } from "../../lib/data/aboutData";

interface SolutionItem {
  id: number;
  title: string;
  description: string;
  mobileImage: string;
  desktopImageLight: string;
  desktopImageDark: string;
  reverse?: boolean;
}

const SelnazSolutions = () => {
  const { theme } = useTheme();

  // Helper function to get title based on id
  const getTitle = (solution: SolutionItem) => {
    switch(solution.id) {
      case 1:
        return (
          <>
            Canlı qarşılayır, tanıyır,<br className="hidden md:block" /> yönləndirir
          </>
        );
      case 2:
        return (
          <>
            Emosional ehtiyacı anlayır və<br className="hidden md:block" /> uyğun cavab verir
          </>
        );
      case 3:
        return (
          <>
            Real vaxtda davranış analizi<br className="hidden md:block" /> aparır
          </>
        );
      case 6:
        return (
          <>
            CRM ilə təbrik, kampaniya və<br className="hidden md:block" /> xatırlatma göndərir
          </>
        );
      default:
        return <span dangerouslySetInnerHTML={{ __html: solution.title }} />;
    }
  };

  return (
    <div className="px-4 md:px-4 openSans flex flex-col gap-13.5 sm:gap-0">
      {selnazSolutionsData.map((solution: SolutionItem) => (
        <div
          key={solution.id}
          className={`md:flex ${solution.reverse ? "md:flex-row-reverse" : ""} md:items-center md:text-start md:gap-25 md:justify-center`}>
          <div className="mb-4 flex flex-col gap-2.5">
            <h2 className="text-[#3D246A] font-bold text-[22px] md:text-[28px] dark:text-[#E1DCE6]">
              {getTitle(solution)}
            </h2>
            <p
              className="font-normal w-full md:w-[80%] sm:w-full text-base leading-[150%] dark:text-[#E1DCE6] text-[#3D246A]"
              dangerouslySetInnerHTML={{ __html: solution.description }}
            />
          </div>
          <div className="md:w-150 md:h-137.75">
            <div className="md:hidden">
              <Image
                className="w-89.5 h-80.5"
                src={solution.mobileImage}
                alt={solution.title}
                width={358}
                height={322}
              />
            </div>
            <div className="hidden md:block">
              <Image
                className={`w-89.5 md:w-150 object-contain ${solution.id === 6 ? "md:h-137.75" : "md:h-127.5"} h-80.5`}
                src={theme === "dark" ? solution.desktopImageDark : solution.desktopImageLight}
                alt={solution.title}
                width={600}
                height={solution.id === 6 ? 551 : 510}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SelnazSolutions;