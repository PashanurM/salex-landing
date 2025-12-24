import React from "react";
import { aboutSectionData } from "../../lib/data/aboutSectionData";

const AboutSection = () => {
  return (
    <div className="p-10.5 md:container md:max-w-334 md:mx-auto mt-0 md:px-82.5">
      <div className="border-2 border-white bg-white/10 backdrop-blur-md shadow-md rounded-[20px] leading-[100%] md:w-179.25 relative z-10">
        <div className="openSans px-4 md:max-w-179.25 md:p-10.5 md:mx-auto md:text-[16px] md:leading-7">
          {aboutSectionData.map((item, index) => (
            <div
              key={item.id}
              className={index < aboutSectionData.length - 1 ? "mb-4" : ""}
            >
              <h2 className="text-[#3D246A] dark:text-[#E1DCE6] text-sm md:text-[20px] leading-relaxed">
                <span className="font-bold dark:text-[#E1DCE6] text-base md:text-[22px] leading-[100%]">
                  {item.title}
                </span>{" "}
                <span className="text-center ">{item.content}</span>
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutSection;