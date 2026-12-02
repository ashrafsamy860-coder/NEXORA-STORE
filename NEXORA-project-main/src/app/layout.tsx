import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "@/providers/StoreProvider";
export const metadata: Metadata = { title: { default: "NEXORA — One store, five departments", template: "%s | NEXORA" }, description: "Explore fashion, technology, home, beauty and sports in one considered shopping destination." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body><StoreProvider>{children}</StoreProvider></body></html>;
}
