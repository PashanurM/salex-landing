import React from "react";

const SalexSection = () => {
  return (
    <div className="md:container md:mx-auto md:max-w-334">
      <div className="p-4 mt-18 md:flex md:flex-col md:items-center md:text-center md:justify-center md:w-full openSans">
        <div className="w-full md:py-2.5 md:px-4 md:w-151.5 border-2 border-white bg-transparent backdrop-blur-[10px] backdrop-saturate-150 shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-[20px]">
          <div className="flex flex-col items-center text-center">
            <div className="py-4 md:py-0 md:mb-4.5">
              <h2 className="font-bold md:text-[28px] text-[22px] dark:text-[#E1DCE6] text-[#3D246A]">
                Niyə məhz Selnaz?
              </h2>
            </div>
            <div className="w-81.5 md:w-143.5 mb-5">
              <p className="font-normal text-[#3D246A] text-base dark:text-[#E1DCE6]">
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
      </div>
    </div>
  );
};

export default SalexSection;