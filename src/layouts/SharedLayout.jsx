import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function SharedLayout() {
  const location = useLocation();
  const pathName = location.pathname;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathName]);

  return (
    <div className="w-full min-h-screen flex flex-col bg-creme font-family-normal justify-start gap-0">
      <Navbar />

      <main className="flex-1 bg-theme-2 md:min-h-[calc(100vh-30px)] flex flex-col w-full justify-center">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default SharedLayout;
