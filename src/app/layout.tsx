import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider"; // Note lowercase 'c'
import PublicLayout from "@/components/Layout/PublicLayout"; // Note lowercase 'c'
import { initToken } from "@/lib/token-utils";
import { ReactNode } from "react"; // Import ReactNode type

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Your App Title",
  description: "Your app description",
};

interface RootLayoutProps {
  children: ReactNode; // Add type definition
}

export default async function RootLayout({ children }: RootLayoutProps) {
  // Initialize token on server side
   initToken().catch(error => {
    console.warn("Token initialization failed:", error);
  });

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        {/* <ThemeProvider> */}
          <PublicLayout>
            <main className="grow">
              {children}
            </main>
          </PublicLayout>
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}