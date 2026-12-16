import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Footballer Studio — Player Lab",
  description: "Create, customize and save your football identity in a cinematic 3D player studio.",
  themeColor: "#080c12"
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
