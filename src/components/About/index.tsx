'use client';

import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import GlassButton from "../Selnaz/GlassButton";
import RobotChat from "../Widgets/RobotChat";

const About = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [queuedMessage, setQueuedMessage] = useState<string | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  const handleCtaClick = (text: string) => {
    setQueuedMessage(text);
    setIsChatOpen(true);
  };

  const handleChatClose = () => {
    setQueuedMessage(null);
    setIsChatOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        handleChatClose();
      }
    };
    if (isChatOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isChatOpen]);

  return (
    <div>
      <div className="w-full flex md:h-full mx-auto items-center justify-center relative">
        <div className="relative h-7.5 w-full md:mt-10 mt-4">
          <GlassButton
            isChatOpen={isChatOpen}
            handleCtaClick={handleCtaClick}
            type="about"
          />
        </div>
        {/* Chat və şəkil - əvvəlki kimi */}
        <div className={`
        fixed z-9999
        right-4 -top-15               
        md:right-30 md:top-17.5   
        md:bottom-auto
        transition-transform duration-300
        ${isChatOpen ? "translate-y-[-15%]" : "translate-y-[120%]"}`}>
          <motion.div
            className=" z-9999 right-12.5 md:right-25 lg:right-25"
            initial={false}
            animate={{
              bottom: isChatOpen ? 570 : 410,
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}>
            <div className="relative w-37.5 h-45">
              {/* Changed: Using Next.js Image for Cloudinary image */}
              <div className="hidden md:block z-9999 cursor-auto absolute bottom-0">
                <Image
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899404/selnazHomeHuge_ykxu2u.png"
                  alt="Selnaz Huge"
                  width={320}
                  height={400}
                  className="relative"
                  data-aos={!isChatOpen ? "fade-right" : undefined}
                  data-aos-delay="100"
                />
              </div>
              <AnimatePresence>
                {!isChatOpen && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    onClick={toggleChat}
                    className="absolute top-34 md:right-5 right-1.25 md:w-27.5 md:h-27.5 w-20 h-20 z-999 flex justify-center items-center rounded-full shadow-md hover:scale-105 transition-transform"
                    style={{ backgroundColor: "#5B2E91" }}
                    data-aos="fade-left"
                    data-aos-delay="250">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-10 h-10 md:w-12.5 md:h-12.5">
                      <path
                        d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z"
                        fill="white"
                      />
                      <circle cx="7" cy="9" r="1" fill="white" />
                      <circle cx="12" cy="9" r="1" fill="white" />
                      <circle cx="17" cy="9" r="1" fill="white" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
              <div className=" md:container md:mx-auto md:max-w-334 relative ">
                <AnimatePresence>
                  {isChatOpen && (
                    <motion.div
                      ref={chatRef}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="z-999 absolute md:right-5 md:top-35 top-57.5 right-0"
                      style={{
                        width: "320px",
                        height: "420px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                        borderRadius: "16px",
                        backgroundColor: "white",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                      }}>
                      <RobotChat
                        queuedMessage={queuedMessage}
                        onClose={handleChatClose}
                        onMessageSent={() => setQueuedMessage(null)}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative w-32.5">
                  {/* Changed: Using Next.js Image for mobile image */}
                  <div className={` z-9999 absolute left-10 ${isChatOpen ? "top-20.75" : "top-0"}  block md:hidden cursor-auto pointer-events-none`}>
                    <Image
                      src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755111062/SelnazHome_o3gwqg.png"
                      alt="Selnaz"
                      width={130}
                      height={160}
                      data-aos={!isChatOpen ? "fade-right" : undefined}
                      data-aos-delay="100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="p-4 md:container md:max-w-334 md:mx-auto mt-18.5  ">
        <div className="md:flex md:flex-col md:gap-6 md:mb-6">
          <div className="flex items-start justify-start md:w-193.75 w-[256px]">
            <h2 className="text-[#3D246A] text-[22px] md:text-[40px] font-bold montserrat flex flex-col md:flex-row md:items-center md:justify-center md:gap-2">
              <span className="dark:text-[#E1DCE6] text-[26px] md:text-[32px]">
                Biznesə
              </span>
              <span className=" dark:text-[#E1DCE6] text-[22px] md:text-[32px]">Yeni Baxış</span>
            </h2>
          </div>
          <div className="flex items-start mt-3 justify-start">
            <h2 className="font-normal dark:text-[#E1DCE6] md:w-253.25 md:h-38.75 openSans md:text-[22px] w-89.5 text-base md:leading-[140%] text-[#3D246A] openSans">
              Selnaz — süni intellekt əsaslı rəqəmsal satış meneceridir. Müştəri
              mesajlarını toplayır, sualları cavablandırır, ehtiyacları təhlil
              edir və onları satış fürsətlərinə çevirir. Real vaxtda çalışan
              Selnaz, bizneslərin onlayn mühitdə müştəri ilə effektiv əlaqə
              qurmasını və satışlarını artırmasını təmin edir. Selnaz, SaleX
              komandası tərəfindən inkişaf etdirilib və müasir satış
              yanaşmalarını süni intellektlə birləşdirərək bizneslərə 7/24 satış
              dəstəyi təqdim edir.
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;