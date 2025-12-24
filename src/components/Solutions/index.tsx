'use client';

import React, { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import RobotChat from "../Widgets/RobotChat";
import { problemsData } from "../../lib/data/solutionsdata";
import { useTheme } from "../ThemeProvider";
import GlassButton from "../Selnaz/GlassButton";

interface ProblemItem {
  id: number;
  title: string;
  description: string;
  gridColSpan: string;
}

const Solutions = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [queuedMessage, setQueuedMessage] = useState<string | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  const cardBgStyle = theme === "dark" ? {
    background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.05))",
  } : {
    background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.049), rgba(0, 0, 0, 0.049))",
  };
  const cardBgClasses = "backdrop-blur-lg shadow-md";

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
    <>
      <style jsx global>{`
        #SelnazHugeSolutions {
          width: 200px !important;
          height: 230px !important;
          max-width: none;
        }

        #SelnazAboutMobile {
          width: 128px !important;
          height: 158px !important;
        }
      `}</style>

      <div>
        <div className="w-full flex md:h-full mx-auto items-center justify-center relative">
          <div className="relative h-30 md:h-15 w-full md:mt-10 mt-4">
            <GlassButton
              isChatOpen={isChatOpen}
              handleCtaClick={handleCtaClick}
              type="solutions"
            />
          </div>
          {/* Chat və şəkil - About komponentindəki kimi */}
          <div className={`
          fixed z-9999
          right-4 -top-15               
          md:right-30 md:top-25   
          md:bottom-auto
          transition-transform duration-300
          ${isChatOpen ? "translate-y-[-2%]" : "translate-y-[120%]"}`}>
            <motion.div
              className="z-9999 right-12.5 md:right-62.5"
              initial={false}
              transition={{ duration: 0.4, ease: "easeInOut" }}>
              <div className="relative w-37.5 h-45">
                <div id="SelnazHugeSolutions" className="hidden md:block z-9999 cursor-auto absolute bottom-0 -right-6.5 md:-right-11.5">
                  <Image
                    src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755506622/Vector_pklntq.webp"
                    alt="Selnaz Huge"
                    width={200}
                    height={230}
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
                      className="absolute top-27.5 md:right-1.5 right-0 md:w-30 md:h-30 w-16.25 h-16.25 z-9999 flex justify-center items-center rounded-full shadow-md hover:scale-105 transition-transform"
                      style={{ backgroundColor: "#5B2E91" }}
                      data-aos="fade-left"
                      data-aos-delay="250">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6.5 h-6.5 md:w-15 md:h-15">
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
                <div className="md:container md:mx-auto md:max-w-334 relative">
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
                    <div id="SelnazAboutMobile" className={`z-999 absolute left-10 ${isChatOpen ? "top-25" : "top-0"} block md:hidden cursor-auto pointer-events-none`}>
                      <Image
                        src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755520834/Vector_ggr3vw.png"
                        alt="Selnaz"
                        width={128}
                        height={158}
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
        <div className="md:container md:max-w-334 mx-auto px-5">
          <div className="md:flex md:flex-col md:gap-6 md:mb-6">
            <div
              className="flex items-start mb-2.5 justify-start md:w-193.75 w-[256px]"
              data-aos="fade-up"
              data-aos-delay="500">
              <h2 className="text-[#3D246A] md:text-[30px] dark:text-[#E1DCE6] text-[22px] font-bold montserrat">
                <span className="text-[#3D246A] dark:text-[#E1DCE6] text-[26px] md:text-[33px]">
                  Problemlər
                </span>{" "}
              </h2>
            </div>
            <div className="openSans flex flex-col gap-2.5">
              <div className="flex flex-col gap-2.5 md:grid md:grid-cols-6 md:gap-4">
                {problemsData.map((problem: ProblemItem) => (
                  <div
                    key={problem.id}
                    className={`px-8 ${problem.gridColSpan} py-6 flex flex-col gap-2.5 border dark:border-none ${cardBgClasses} rounded-[20px]`}
                    style={cardBgStyle}
                  >
                    <h2 className="font-semibold text-[16px] sm:text-[18px] md:text-[18px] lg:text-[22px] leading-[100%] dark:text-[#E1DCE6] text-[#3D246A]">
                      {problem.title}
                    </h2>

                    <p
                      className="font-normal text-[14px] sm:text-[16px] md:text-[16px] lg:text-[18px] leading-[150%] dark:text-[#E1DCE6] text-[#3D246A]"
                      dangerouslySetInnerHTML={{ __html: problem.description }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Solutions;