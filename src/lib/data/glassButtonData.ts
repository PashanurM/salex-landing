export interface GlassButtonMessage {
  text: string;
  fontClass: string;
}

export interface GlassButtonMessages {
  about: GlassButtonMessage;
  suggestions: GlassButtonMessage;
  solutions: GlassButtonMessage;
  contact: GlassButtonMessage;
}

export const glassButtonMessages: GlassButtonMessages = {
  about: {
    text: "Artıq təxminlər yox, dəqiq analiz və real nəticələr dövrüdür",
    fontClass: "font-medium",
  },
  suggestions: {
    text: "Ehtiyacına uyğun planı seç — gizli ödənişlər yoxdur, yalnız ağıllı funksiyalar və şəffaf qiymətlər",
    fontClass: "font-medium",
  },
  solutions: {
    text: "Problemləri analiz etdik və onları aradan qaldırmaq üçün ağıllı və effektiv yollar yaratdıq",
    fontClass: "font-medium",
  },
  contact: {
    text: "Əgər xidmətlərimizlə bağlı sualınız yaranıbsa, bizimlə əlaqə saxlayın.",
    fontClass: "font-medium",
  },
};