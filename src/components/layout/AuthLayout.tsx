import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-muted/30 font-sans text-foreground overflow-x-hidden relative">
      {/* Minimal branding / Return handle */}
      <header className="p-6 absolute top-0 left-0 w-full flex justify-between items-center z-20 pointer-events-none">
        <Link 
          to="/" 
          className="inline-flex items-center gap-3 text-primary font-bold text-2xl hover:opacity-80 transition-opacity drop-shadow-sm pointer-events-auto" 
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <img src="/img/logo.png" alt="Logo" className="w-14 h-14 object-contain drop-shadow-md" />
          <span className="hidden sm:inline-block mt-0.5">Al-Radwan</span>
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col items-center justify-center p-4 pt-24 pb-12 relative z-10 w-full">
        <Outlet />
      </main>
    </div>
  );
}
