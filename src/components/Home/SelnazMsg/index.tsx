'use client';

import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import GlassButton from "../../Selnaz/GlassButton";
import RobotChat from "../../Widgets/RobotChat";

interface GlassButtonProps {
  isChatOpen: boolean;
  handleCtaClick: (text: string) => void;
  type: string;
}

export default function SelnazMsg() {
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
    <div className="w-full flex md:h-full mx-auto items-center justify-center relative">
      <div className="relative h-75 w-full">
        <GlassButton
          isChatOpen={isChatOpen}
          handleCtaClick={handleCtaClick}
          type="home"
        />
      </div>
      {/* Chat və şəkil - About komponentindəki kimi */}
      <div className={`
        fixed z-9999
        right-4 -top-15               
        md:right-42.5 md:top-17.5   
        md:bottom-auto
        transition-transform duration-300
        ${isChatOpen ? "translate-y-[-2%]" : "translate-y-[120%]"}`}>
        <motion.div
          className="z-9999 right-12.5 md:right-62.5"
          initial={false}
          transition={{ duration: 0.4, ease: "easeInOut" }}>
          <div className="relative w-45 h-45">
            <div className={`hidden md:block z-9999 cursor-auto absolute right-16 w-[320px] h-auto ${isChatOpen ? "-top-18.75" : "top-0"}`}>
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899404/selnazHomeHuge_ykxu2u.png"
                alt="Selnaz Huge"
                width={320}
                height={400}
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
                  className="absolute top-45 right-2.25 md:right-22.5 md:top-52.5 md:w-32.5 md:h-32.5 w-18.75 h-18.75 z-999 flex justify-center items-center rounded-full shadow-md hover:scale-105 transition-transform"
                  style={{ backgroundColor: "#5B2E91" }}
                  data-aos="fade-left"
                  data-aos-delay="250">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8.25 h-8.5 md:w-16.25 md:h-16.25">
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
                <div className={`z-9999 absolute left-20 ${isChatOpen ? "top-27.5" : "top-15"} block md:hidden cursor-auto pointer-events-none`}>
                  <Image
                    src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755111062/SelnazHome_o3gwqg.png"
                    alt="Selnaz"
                    width={110}
                    height={140}
                    style={{ width: "110.62px", height: "auto" }}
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
  );
}