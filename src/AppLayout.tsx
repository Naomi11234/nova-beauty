import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

type AppLayoutProps = {
  favoriteCount: number;
  cartCount: number;
};

export default function AppLayout({ favoriteCount, cartCount }: AppLayoutProps) {
  return (
    <div id="home" dir="rtl" className="flex min-h-dvh flex-col bg-[#fffaf7]">
      <Navbar favoriteCount={favoriteCount} cartCount={cartCount} />
      <Outlet />
      <Footer />
    </div>
  );
}