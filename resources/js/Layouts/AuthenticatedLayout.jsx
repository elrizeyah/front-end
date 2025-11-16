import { useEffect, useRef, useState } from "react";
import Menu from "@/Components/Menu";

export default function AuthenticatedLayout({ header, children, user }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
  const sidebarRef = useRef(null);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarOpen(false);
      }
    };

    if (sidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  // Dummy user if none passed
  const currentUser = user || { name: "John Doe", email: "johndoe@example.com" };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* ==================== SIDEBAR ==================== */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full bg-[#4b2e17] text-white w-56 transform transition-transform duration-300 z-40 flex flex-col justify-between ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top section: Logo + Links */}
        <div>
          <div className="flex items-center justify-between px-4 py-6 border-b border-[#5c3c21]">
            <img src="/images/2.png" alt="Logo" className="h-20 w-auto mx-auto" />
          </div>

          {/* Sidebar links */}
          <nav className="mt-6 space-y-3 text-sm">
            <a href="/dashboard" className="flex items-center gap-3 px-6 py-2 rounded transition-colors duration-200 hover:bg-[#5a3c24] w-full">
              📊 Dashboard
            </a>
            <a href="/inventory1" className="flex items-center gap-3 px-6 py-2 rounded transition-colors duration-200 hover:bg-[#5a3c24] w-full">
              📦 Products
            </a>
            <a href="/transaction-record" className="flex items-center gap-3 px-6 py-2 rounded transition-colors duration-200 hover:bg-[#5a3c24] w-full">
              💰 Transactions
            </a>
            <a href="/sales-report" className="flex items-center gap-3 px-6 py-2 rounded transition-colors duration-200 hover:bg-[#5a3c24] w-full">
              📑 Reports
            </a>
          </nav>
        </div>

        {/* Bottom section: Logout */}
        <div className="mb-6 px-6">
          <button
            onClick={() => alert("Logging out...")}
            className="flex items-center gap-3 px-6 py-2 hover:bg-[#5a3c24] w-full text-left rounded"
          >
            ⏻ Log Out
          </button>
        </div>
      </aside>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="flex-1 flex flex-col">
        {/* ==================== HEADER NAVBAR ==================== */}
        <nav className="bg-white border-b border-gray-100" style={{ height: "7rem" }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex justify-between items-center h-full">
              {/* Left: Burger Menu + Logo */}
              <div className="flex items-center space-x-4 h-full ml-[3rem]">
                <div className="fixed top-4 left-4 z-50">
                  {!sidebarOpen ? (
                    <Menu toggleMenu={() => setSidebarOpen(true)} />
                  ) : (
                    <button onClick={() => setSidebarOpen(false)} className="p-2 text-white">
                      ✕
                    </button>
                  )}
                </div>

                <a href="/dashboard">
                  <img src="/images/2.png" alt="Logo" style={{ height: "7rem" }} />
                </a>
              </div>

              {/* Right side: Nav links + Profile */}
              <div className="flex items-center space-x-6">
                <div className="hidden sm:flex space-x-8">
                  <a
                    href="/dashboard"
                    className="text-[#4b2e17] font-medium text-[1.3rem] cursor-pointer bg-none border-none p-0 transition-all duration-300 hover:scale-105 hover:drop-shadow-lg hover:font-bold"
                  >
                    Dashboard
                  </a>
                  <button
                    className="text-[#4b2e17] font-medium text-[1.3rem] cursor-pointer bg-none border-none p-0 transition-all duration-300 hover:scale-105 hover:drop-shadow-lg hover:font-bold"
                    onClick={() => {
                      const el = document.getElementById("quick-access");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    Quick Access
                  </button>
                </div>

                {/* Profile icon */}
                <a href="/profile" className="flex items-center justify-center w-10 h-10" title="Profile">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4b2e17" className="w-6 h-6">
                    <path d="M12 12c2.8 0 5-2.2 5-5s-2.2-5-5-5-5 2.2-5 5 2.2 5 5 5z" />
                    <path d="M4 20c0-3.3 2.7-6 6-6h4c3.3 0 6 2.7 6 6v1H4v-1z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Optional page header */}
        {header && (
          <header className="bg-white shadow">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{header}</div>
          </header>
        )}

        {/* Main content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
