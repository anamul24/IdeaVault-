import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});
export const metadata = {
  title: "IdeaVault - Startup Idea Sharing Platform",
  description: "Share, explore, and validate startup ideas.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {
        <body
          className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300`}
          suppressHydrationWarning
        >
          {
             <ThemeProvider>
              {
                 <AuthProvider>
                  { <Navbar />}
                  {
                     <main className="flex-grow pt-20">
                      {children}
                    </main>
                  }
                  { <Footer />}
                </AuthProvider>
              }
            </ThemeProvider>
          }
        </body>
      }
    </html>
  );
}
