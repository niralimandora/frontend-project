import { Geist, Geist_Mono } from "next/font/google"; // or whatever they are using now... wait, let me just use standard Inter.
import "./globals.css";
import { Providers } from "../components/Providers";

export const metadata = {
  title: "Clinic Queue Management",
  description: "Queue management system for clinics",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gray-50 text-gray-900">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
