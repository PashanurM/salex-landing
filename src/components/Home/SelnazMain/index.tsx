import React from "react";
import Image from "next/image";

const SelnazMain = () => {
  return (
    <div className="md:relative md:-bottom-32.5">
      <div className="md:container md:mx-auto md:max-w-334">
        <div className="relative w-full min-h-175 md:min-h-205">
          {/* Container for the four top images */}

          <div className="absolute bottom-84 left-1/2 -translate-x-1/2 z-10 hidden md:block">
            <Image
              src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899487/ortaHuge_uurh3s.svg"
              alt="Main happy character with hands up (desktop)"
              width={200}
              height={300}
            />
          </div>

          <div className="absolute bottom-84 left-1/2 -translate-x-1/2 z-10 block md:hidden">
            <Image
              className="w-35"
              src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755547143/image_1_zirhag.png"
              alt="Main happy character with hands up (mobile)"
              width={140}
              height={180}
            />
          </div>

          <div className="absolute bottom-47.5 md:bottom-60 md:left-144.25 left-1/2 transform -translate-x-1/2 z-20 px-4 w-full max-w-md">
            <div className="w-full md:w-152.5 text-[#3D246A] border-2 border-white bg-transparent shadow-[0_4px_30px_rgba(0.1)] bg-linear-to-r from-white/10 via-white/5 to-white/10 backdrop-blur-[20px] backdrop-saturate-150 rounded-[20px] flex justify-center items-center">
              <div className="flex justify-center items-center text-center py-5">
                <h2 className="font-normal md:w-144.5 text-md leading-relaxed text-center dark:text-[#E1DCE6]">
                  Sizinlə{" "}
                  <span className="font-semibold dark:text-[#E1DCE6]">
                    7/24
                  </span>{" "}
                  işləyən, yorulmayan, təzyiq altında belə səhv etməyən satış
                  menecerinizdir. Ən əsası,{" "}
                  <span className="font-semibold dark:text-[#E1DCE6]">
                    şirkətinizin satış ruhunu
                  </span>{" "}
                  <span className="font-semibold dark:text-[#E1DCE6]">
                    rəqəmsal dünyaya
                    <br />
                    daşıyır
                  </span>
                  .
                </h2>
              </div>
            </div>
          </div>

          {/* Sol1 (leftmost dashed line) */}
          <div className="absolute bottom-102 left-[calc(94%-200px)] z-0 md:hidden">
            <div className="relative right-4.25 top-12.5 md:hidden">
              <div className="absolute -right-10.75 -top-12.5">
                <Image
                  className="w-20"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755547560/Ellipse_8_hj0qbb.png"
                  alt="Smiling character looking right"
                  width={80}
                  height={80}
                />
              </div>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899493/sol1_ogft2s.svg"
                alt="test1"
                width={80}
                height={159}
              />
            </div>
          </div>
          <div className="absolute bottom-95 left-[calc(64%-200px)] hidden z-0 md:block">
            <div className="relative h-full w-full hidden md:block">
              <div className="absolute w-28 -top-27.5 -right-15 hidden md:block">
                <Image
                  className="w-full h-full"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899490/Sagselhuge1_e2i1w4.svg"
                  alt="Smiling character looking right"
                  width={112}
                  height={112}
                />
              </div>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899489/sagline2_ws4r2q.svg"
                alt="sagline2"
                width={200}
                height={300}
              />
            </div>
          </div>
          {/* Sol2 (inner left dashed line) */}
          <div className="absolute bottom-118.75 right-72.5 z-0 md:hidden">
            <div className="relative -right-45 top-5 md:hidden">
              <div className="absolute left-6.75 w-20 h-20 -top-11">
                <Image
                  className="w-20"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755547496/Frame_7240_b9jbtw.png"
                  alt="Surprised character looking forward"
                  width={80}
                  height={80}
                />
              </div>

              <Image
                className="w-25 h-39.75"
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899494/sol2_iiib3d.svg"
                alt="test2"
                width={100}
                height={159}
              />
            </div>
          </div>
          <div className="absolute bottom-98.75 left-[calc(59%-100px)] hidden z-0 md:block">
            <div className="relative h-full w-full hidden md:block">
              <div className="absolute w-28 -top-27.5 -right-15 hidden md:block">
                <Image
                  className="w-full h-full"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899492/Sagselhuge2_imgocg.svg"
                  alt="Surprised character looking forward"
                  width={112}
                  height={112}
                />
              </div>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899489/sagline1_kfhl7n.svg"
                alt="sagline1"
                width={200}
                height={300}
              />
            </div>
          </div>
          {/* Sag2 (inner right dashed line) */}
          <div className="absolute bottom-125 right-[calc(72%-100px)] z-0 md:hidden">
            <div className="relative left-2.5 top-5 md:hidden">
              <div className="absolute -left-0.75 -top-20">
                <Image
                  className="w-20"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755547398/Ellipse_11_xd0ac8.png"
                  alt="Thinking character looking up-left"
                  width={80}
                  height={80}
                />
              </div>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899488/sag2_cttlti.svg"
                alt="Dashed line connecting characters"
                width={100}
                height={159}
              />
            </div>
          </div>
          <div className="absolute bottom-99.25 right-[calc(59%-100px)] hidden z-0 md:block">
            <div className="relative h-full w-full hidden md:block">
              <div className="absolute w-28 -top-27.5 right-65 hidden md:block">
                <Image
                  className="w-full h-full"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899496/Solselhuge2_lpuh2i.svg"
                  alt="Thinking character looking up-left"
                  width={112}
                  height={112}
                />
              </div>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899494/solline1_szr0g5.svg"
                alt="Solline1"
                width={200}
                height={300}
              />
            </div>
          </div>
          {/* Sag1 (rightmost dashed line) */}
          <div className="absolute bottom-105 right-[calc(110%-200px)] z-0 md:hidden">
            <div className="relative left-4.25 top-12.5 md:hidden">
              <div className="absolute -left-10.75 -top-15">
                <Image
                  className="w-20"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755547274/Ellipse_12_woedjb.png"
                  alt="Smiling character looking left"
                  width={80}
                  height={80}
                />
              </div>

              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899488/sag1_rtshel.svg"
                alt="test"
                width={80}
                height={159}
              />
            </div>
          </div>
          <div className="absolute bottom-95 right-[calc(64%-200px)] hidden z-0 md:block">
            <div className="relative h-full w-full hidden md:block">
              <div className="absolute w-28 -top-27.5 right-110.75 hidden md:block">
                <Image
                  className="w-full h-full"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899496/Solselhuge1_goabyu.svg"
                  alt="Smiling character looking left"
                  width={112}
                  height={112}
                />
              </div>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899494/solline2_c2fr59.svg"
                alt="testSolline2"
                width={200}
                height={300}
              />
            </div>
          </div>
          <div className="absolute bottom-131.5 right-[calc(64%-200px)] hidden z-0 md:block">
            <div className="relative h-full w-full">
              <div className="absolute w-28 -top-27.5 -right-14.25 hidden md:block">
                <Image
                  className="w-full h-full"
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899489/ortaSelUst_rcfioq.svg"
                  alt="Smiling character looking right"
                  width={112}
                  height={112}
                />
              </div>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899487/ortaline_xxdsuk.svg"
                alt="testorta"
                width={200}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelnazMain;