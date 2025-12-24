'use client';

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import RobotChat from "../Widgets/RobotChat";
import GlassButton from "../Selnaz/GlassButton";

const Suggestions = () => {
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
    <>
      <style jsx global>{`
        #SelnazHugeimg {
          width: 224px !important;
          height: 370px !important;
          max-width: none;
        }

        #SelnazHugeSolutions {
          width: 250px !important;
          height: 300px !important;
          max-width: none;
        }
      `}</style>

      <div>
        <div className="w-full flex md:h-full mx-auto items-center justify-center relative">
          <div className="relative h-15 md:h-7.5 w-full md:mt-10 mt-4">
            <GlassButton
              isChatOpen={isChatOpen}
              handleCtaClick={handleCtaClick}
              type="suggestions"
            />
          </div>
          {/* Chat və şəkil - About komponentindəki kimi */}
          <div className={`
          fixed z-9999
          right-4 -top-15               
          md:right-27.5 md:top-17.5   
          md:bottom-auto
          transition-transform duration-300
          ${isChatOpen ? "translate-y-[-15%]" : "translate-y-[120%]"}`}>
            <motion.div
              className="z-9999 right-12.5 md:right-25 lg:right-25"
              initial={false}
              transition={{ duration: 0.4, ease: "easeInOut" }}>
              <div className="relative w-37.5 h-45">
                <div id="SelnazHugeimg" className={`hidden md:block z-998 cursor-auto absolute ${isChatOpen ? "-top-25" : "-top-25"}`}>
                  <Image
                    src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755507574/Vector_qlavs6.png"
                    alt="Selnaz Huge"
                    width={224}
                    height={370}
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
                      className="absolute top-34 md:-right-7.25 right-1.25 md:w-27.5 md:h-27.5 w-20 h-20 z-999 flex justify-center items-center rounded-full shadow-md hover:scale-105 transition-transform"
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
                <div className="md:container md:mx-auto md:max-w-334 relative">
                  <AnimatePresence>
                    {isChatOpen && (
                      <motion.div
                        ref={chatRef}
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="z-999 absolute md:-right-8.75 md:top-35 top-57.5 right-0"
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

                  <div className="relative w-37.5">
                    <div className={`z-998 absolute left-2 ${isChatOpen ? "top-20.75" : "-top-5"} w-full block md:hidden cursor-auto pointer-events-none`}>
                      <Image
                        src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755523584/Vector_yvwqzo.png"
                        alt="Selnaz"
                        width={150}
                        height={200}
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
        <div className="p-4 md:container md:max-w-334 md:mx-auto">
          <div className="flex items-start mt-12.5 justify-start w-[256px]">
            <h2 className="text-[#3D246A] dark:text-[#E1DCE6] text-[26px] font-bold montserrat">
              Ağıllı Həllər
              <br className="dark:text-[#E1DCE6]" />
              Şəffaf Qiymətlər
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Suggestions;