'use client';

import React from "react";
import Image from "next/image";
import { useTheme } from "../../ThemeProvider";
import { integrationsData, integrationsTitle } from "../../../lib/data/integrationsdata";

interface IntegrationItem {
  id: number;
  title: string;
  lightImage: string;
  darkImage: string;
}

const Integrations = () => {
  const { theme } = useTheme();
  
  // İlk 4 kartı birinci sətirdə, qalan 3-ü ikinci sətirdə göstərmək üçün
  const firstRow = integrationsData.slice(0, 4);
  const secondRow = integrationsData.slice(4);

  return (
    <div className="md:container md:mx-auto md:max-w-334">
      <div className="p-4 montserrat">
        <div className="mb-5.5 flex items-start text-start justify-start">
          <h2 className="font-bold dark:text-[#E1DCE6] text-[#3D246A] text-[28px]">
            {integrationsTitle}
          </h2>
        </div>
        <div className="flex md:flex flex-col md:gap-0 gap-4">
          <div className="md:flex md:gap-4 md:items-center md:justify-center">
            {firstRow.map((integration: IntegrationItem) => (
              <div
                key={integration.id}
                className={`w-full mb-4 md:w-77.5 ${integration.id === 4 ? "md:mb-3.5" : ""} text-[#3D246A] border-y border-white bg-transparent shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[20px] backdrop-saturate-150 rounded-[20px] flex items-center text-center justify-center py-5.75 gap-1.75`}>
                <Image
                  src={theme === "dark" ? integration.darkImage : integration.lightImage}
                  alt={integration.title}
                  width={40} // Adjust based on your image size
                  height={40} // Adjust based on your image size
                  className="w-auto h-auto"
                />
                <h2 className="font-semibold dark:text-[#E1DCE6] text-[#3D246A] text-base">
                  {integration.title}
                </h2>
              </div>
            ))}
          </div>
          <div className="md:flex mb-4 md:gap-4 gap-4 md:items-center md:justify-center">
            {secondRow.map((integration: IntegrationItem) => (
              <div
                key={integration.id}
                className="w-full mb-4 md:w-77.5 text-[#3D246A] border-y border-white bg-transparent shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[20px] backdrop-saturate-150 rounded-[20px] flex items-center text-center justify-center py-5.75 gap-1.75">
                <Image
                  src={theme === "dark" ? integration.darkImage : integration.lightImage}
                  alt={integration.title}
                  width={40}
                  height={40}
                  className="w-auto h-auto"
                />
                <h2 className="font-semibold dark:text-[#E1DCE6] text-[#3D246A] text-base">
                  {integration.title}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Integrations;