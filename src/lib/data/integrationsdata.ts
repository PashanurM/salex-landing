export interface IntegrationItem {
  id: number;
  title: string;
  lightImage: string;
  darkImage: string;
}

export const integrationsTitle: string = "Bütün inteqrasiyalar";

export const integrationsData: IntegrationItem[] = [
  {
    id: 1,
    title: "Web site",
    lightImage: "/icons/streamline-plump_web-remix.svg", // Updated path
    darkImage: "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755244920/streamline-plump_web-remix_pszrlf.svg",
  },
  {
    id: 2,
    title: "E-commerce",
    lightImage: "/icons/streamline-ultimate_e-commerce-touch-buy-bold.svg", // Updated path
    darkImage: "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755244920/streamline-ultimate_e-commerce-touch-buy-bold_o8dcnc.svg",
  },
  {
    id: 3,
    title: "LiveChat",
    lightImage: "/icons/simple-icons_livechat.svg", // Updated path
    darkImage: "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755244919/simple-icons_livechat_tof8mc.svg",
  },
  {
    id: 4,
    title: "Telegram",
    lightImage: "/icons/hugeicons_telegram.svg", // Updated path
    darkImage: "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755244918/hugeicons_telegram_jcobyv.svg",
  },
  {
    id: 5,
    title: "Whatsapp",
    lightImage: "/icons/whatsapp-line.svg", // Updated path
    darkImage: "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755244918/mingcute_whatsapp-line_aenrue.svg",
  },
  {
    id: 6,
    title: "Instagram",
    lightImage: "/icons/instagram-fill.svg", // Updated path
    darkImage: "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755244918/akar-icons_instagram-fill_prbpcc.svg",
  },
  {
    id: 7,
    title: "Facebook",
    lightImage: "/icons/facebook-1.svg", // Updated path
    darkImage: "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755244919/streamline-plump_facebook-1_g043xm.svg",
  },
];