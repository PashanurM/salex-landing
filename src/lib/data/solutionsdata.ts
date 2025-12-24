export interface ProblemItem {
  id: number;
  title: string;
  description: string;
  gridColSpan: string;
}

export const problemsData: ProblemItem[] = [
  {
    id: 1,
    title: "Yönləndirmə yoxdur",
    description: "Müştəri təlabatı doğru aşkar edilə bilmədiyi üçün , uyğun məhsula doğru yönləndirə bilmirlər",
    gridColSpan: "md:col-span-2",
  },
  {
    id: 2,
    title: "Zamanında geri dönüş yoxdur",
    description: "Müştəri yazır , məlumat istəyir amma saatlarla, günlərlə cavab verilmir. Bayram , kampaniya və ad günləri unudulur. Müştəri münasibəti zəifləyir",
    gridColSpan: "md:col-span-3 md:w-[80%]",
  },
  {
    id: 3,
    title: "Parçalanmış platformalar",
    description: "Sayt, sosial şəbəkələr və WhatsApp arasında məlumatlar itir",
    gridColSpan: "md:col-span-2",
  },
  {
    id: 4,
    title: "Emosional bağ qurulmur",
    description: "Standart cavablar müştərinin marağını çəkmir, çevrilmə azalır",
    gridColSpan: "md:col-span-2",
  },
  {
    id: 5,
    title: "Ehtiyac analizi aparılmır",
    description: "Sistem müştərinin nə istədiyini anlamır",
    gridColSpan: "md:col-span-2",
  },
];