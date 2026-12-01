import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "../config/profile";

export const metadata: Metadata = {
  title: `${profile.workshopName} | ${profile.name}`,
  description: `An illustrated developer workshop by ${profile.name}, ${profile.role}.`,
  icons: { icon: "/workshop-mark.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={GeistSans.variable}><body>{children}</body></html>;
}
