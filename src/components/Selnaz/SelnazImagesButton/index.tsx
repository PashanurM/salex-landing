'use client';

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import RobotChat from "../../Widgets/RobotChat";

interface SelnazImagesButtonProps {
  isChatOpen: boolean;
  toggleChat: () => void;
  chatRef: React.RefObject<HTMLDivElement>;
  queuedMessage: string | null;
  handleChatClose: () => void;
  type?: "home" | "about" | "suggestions" | "solutions" | "contact";
}

const SelnazImagesButton = ({
  isChatOpen,
  toggleChat,
  chatRef,
  queuedMessage,
  handleChatClose,
  type = "home",
}: SelnazImagesButtonProps) => {
  const isAbout = type === "about";
  const isSuggestions = type === "suggestions";
  
  const bottomPosition = isAbout || isSuggestions 
    ? (isChatOpen ? 530 : 410) 
    : (isChatOpen ? 540 : 410);
  
  const buttonBottom = isAbout 
    ? "bottom-[-336%]" 
    : isSuggestions 
    ? "bottom-[-330%]" 
    : "bottom-[-350%]";
  
  const buttonSize = isSuggestions 
    ? "md:w-[80px] md:h-[80px]" 
    : "md:w-[110px] md:h-[110px]";
  
  const buttonDesktopBottom = isSuggestions 
    ? "md:bottom-[-730px] md:right-[-765px]" 
    : "md:bottom-[-780px] md:right-[-764px]";
  
  const chatBottom = isAbout 
    ? "bottom-[-980px] right-[-260px] md:bottom-[-880px] md:right-[-990px]" 
    : isSuggestions 
    ? "bottom-[-940px] right-[-220px] md:bottom-[-860px] md:right-[-800px]" 
    : "bottom-[-980px] right-[-220px] md:bottom-[-880px] md:right-[-800px]";
  
  const mobileImageBottom = isAbout 
    ? "bottom-[-610px]" 
    : isSuggestions 
    ? "bottom-[-580px]" 
    : "bottom-[-590px]";
  
  const mobileImageRight = isAbout 
    ? "right-[-280px]" 
    : isSuggestions 
    ? "right-[-240px]" 
    : "right-[-230px]";
  
  const desktopImageSrc = isSuggestions
    ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755507574/Vector_qlavs6.png"
    : "https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899404/selnazHomeHuge_ykxu2u.png";
  
  const desktopImageBottom = isSuggestions
    ? "bottom-[-720px]"
    : "bottom-[-720px]";
  
  const desktopImageRight = isSuggestions
    ? "right-[-780px]"
    : "right-[-790px]";
  
  const mobileImageSrc = isSuggestions
    ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755523584/Vector_yvwqzo.png"
    : "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755111062/SelnazHome_o3gwqg.png";

  return (
    <div className="fixed z-9999">
      <motion.div
        className="absolute z-9999 right-12.5 md:right-62.5"
        initial={false}
        animate={{
          bottom: bottomPosition,
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}>
        <div className="relative w-37.5 h-45">
          <div className={`absolute ${desktopImageBottom} hidden md:block ${desktopImageRight} ${isSuggestions ? "z-999" : "z-9999"} cursor-auto md:scale-125`}>
            <Image
              src={desktopImageSrc}
              alt="Selnaz Huge"
              width={isSuggestions ? 220 : 320}
              height={isSuggestions ? 300 : 400}
              data-aos="fade-right"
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
                className={`absolute ${buttonSize} w-15 h-15 ${buttonBottom} -right-56 ${buttonDesktopBottom} ${isSuggestions ? "z-9999" : "z-[-1]"} flex justify-center items-center rounded-full shadow-md hover:scale-105 transition-transform`}
                style={{ backgroundColor: "#5B2E91" }}
                data-aos="fade-left"
                data-aos-delay="250">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 md:w-8.75 md:h-8.75">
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
                  className={`absolute ${chatBottom} z-999`}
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
                    onMessageSent={() => {}}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative w-full h-50 md:h-100">
              <div className={`absolute ${mobileImageBottom} ${isSuggestions ? "z-999" : "z-9999"} ${mobileImageRight} block md:hidden cursor-auto pointer-events-none`}>
                <Image
                  src={mobileImageSrc}
                  alt="Selnaz"
                  width={isSuggestions ? 160 : 100}
                  height={isSuggestions ? 200 : 120}
                  data-aos="fade-right"
                  data-aos-delay="100"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SelnazImagesButton;