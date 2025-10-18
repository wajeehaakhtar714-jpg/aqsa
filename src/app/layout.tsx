import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Elegance Boutique",
  description: "Trendy fashion for every occasion",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans text-white bg-gradient-to-b from-blue-500 to-pink-400 scroll-smooth">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-4 bg-blue-800/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
          <h1 className="text-2xl font-bold flex items-center gap-2">👗 Elegance Boutique</h1>
          <ul className="flex gap-6 text-lg">
            <li className="hover:text-yellow-300 transition"><a href="#home">Home</a></li>
            <li className="hover:text-yellow-300 transition"><a href="#about">About</a></li>
            <li className="hover:text-yellow-300 transition"><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <main className="pt-24">{children}</main>

        <footer className="text-center p-4 bg-blue-900/80 mt-20">
          © 2025 Elegance Boutique — All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
