import React from "react";
import Image from "next/image";

const AboutSel = () => {
  return (
    <div className="mt-32.5 md:mt-90.75 px-4 text-[#3D246A] md:flex md:flex-col md:items-center md:text-center md:justify-center md:w-full openSans">
      {/* Text box */}
      <div className="w-full md:py-6 md:w-151.5 border border-white/30 shadow-[0_4px_30px_rgba(0,0,0,0.1)] bg-linear-to-r from-white/10 via-white/5 to-white/10 backdrop-blur-[10px] backdrop-saturate-150 rounded-[20px]">
        <div className="flex flex-col items-center text-center">
          <div className="py-5 md:py-0 md:mb-4.5">
            <h2 className="font-bold md:text-[28px] dark:text-[#E1DCE6] text-[22px] text-[#3D246A]">
              Niyə məhz Selnaz?
            </h2>
          </div>
          <div className="w-81.5 md:w-143.5 mb-5">
            <p className="font-light text-[#3D246A] dark:text-[#E1DCE6] text-base">
              Selnaz sadəcə bot deyil,{" "}
              <span className="font-semibold dark:text-[#E1DCE6]">
                rəqəmsal satış
              </span>{" "}
              <span className="font-semibold dark:text-[#E1DCE6]">
                əməkdaşınızdır
              </span>
              . Situasiyaya uyğun dinamik cavablar verir, bəzən satır, bəzən
              sadəcə qulaq asır. Müştəri ilə emosional bağ quraraq, onu
              yönləndirir,{" "}
              <span className="font-semibold dark:text-[#E1DCE6]">güvən</span>{" "}
              yaradır.
            </p>
          </div>
        </div>
      </div>

      {/* Şəkillər text box-un altında */}
      {/* Mobil */}
      <div className="block md:hidden -mt-107.5 w-65 mx-auto">
        <Image
          src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755586923/ChatGPT_Image_Jul_16_2025_06_22_11_PM-Photoroom_1_gynfsg.png"
          alt="about"
          width={260}
          height={400}
          className="w-65 h-auto"
        />
      </div>
      {/* Desktop */}
      <div className="hidden md:block -mt-162 mx-auto">
        <Image
          src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899480/aboutHuge_azzsvd.svg"
          alt="about"
          width={600}
          height={700}
          className="h-auto"
        />
      </div>
    </div>
  );
};

export default AboutSel;