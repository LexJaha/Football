import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Footballer Studio Pro", description: "Create your football identity in a cinematic 3D studio." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
