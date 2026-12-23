import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function GlobalLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans text-foreground">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Main Content Area */}
      <main className={cn(
        "flex-1 w-full flex flex-col relative overflow-x-hidden",
        !isHome && "pt-[80px] md:pt-[92px]" // Height of Navbar
      )}>
        <Outlet />
      </main>

      {/* 3. Global Footer */}
      <Footer />
      
      {/* 4. Global Floating Lead Gen CTA */}
      <FloatingWhatsApp />
    </div>
  );
}
