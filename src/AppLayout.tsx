import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

type AppLayoutProps = {
  children: ReactNode;
  favoriteCount: number;
  cartCount: number;
};

export default function AppLayout({ children, favoriteCount, cartCount }: AppLayoutProps) {
  return (
    <div id="home" dir="rtl" className="flex min-h-dvh flex-col bg-[#fffaf7]">
      <Navbar favoriteCount={favoriteCount} cartCount={cartCount} />
      {children}
      <Footer />
    </div>
  );
}