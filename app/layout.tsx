import { Aboreto } from "next/font/google";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";

const aboreto = Aboreto({
  weight: "400", // Regular
  subsets: ["latin"],
  variable: "--font-aboreto",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${aboreto.variable} font-sans antialiased bg-background`}
      >
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
