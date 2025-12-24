export interface NavLink {
  id: number;
  label: string;
  path: string;
}

export const navLinks: NavLink[] = [
  {
    id: 1,
    label: "Haqqımızda",
    path: "/about", // Updated to Next.js route
  },
  {
    id: 2,
    label: "Həll yolları",
    path: "/solutions", // Updated to Next.js route
  },
  {
    id: 3,
    label: "Təkliflər",
    path: "/suggestions", // Updated to Next.js route
  },
  {
    id: 4,
    label: "Əlaqə",
    path: "/contact", // Updated to Next.js route
  },
];