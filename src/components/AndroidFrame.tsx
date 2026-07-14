import React from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Smartphone, Monitor, Wifi, Battery, Signal, Shield, Moon, Sun, Bell, LogOut, Menu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AndroidFrameProps {
  children: React.ReactNode;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children }) => {
  const { viewMode, setViewMode, settings, toggleDarkMode, logout, currentUser, notifications, setTab, currentTab } = usePharmacy();
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const getSystemTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  };

  if (viewMode === "desktop") {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
        {/* Widescreen Header */}
        <header className="sticky top-0 z-40 bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 px-6 py-4 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-600 text-white rounded-lg flex items-center justify-center shadow-xs">
              <Shield className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-emerald-600 dark:text-emerald-500 font-sans">
                {settings.pharmacyName}
              </h1>
              <p className="text-xs text-slate-400 dark:text-zinc-500 font-mono">Pharmacy Management Suite</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* View switcher */}
            <div className="bg-slate-100 dark:bg-zinc-800 p-1 rounded-lg flex gap-1">
              <button
                id="toggle-mobile-view"
                onClick={() => setViewMode("mobile")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100"
              >
                <Smartphone className="w-4 h-4" />
                <span>Android App View</span>
              </button>
              <button
                id="toggle-desktop-view"
                onClick={() => setViewMode("desktop")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-zinc-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
              >
                <Monitor className="w-4 h-4" />
                <span>Responsive Web</span>
              </button>
            </div>

            {/* Quick Actions */}
            <button
              id="header-notif-btn"
              onClick={() => setTab("notifications")}
              className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-400 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce border-2 border-white dark:border-zinc-900">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <button
              id="header-theme-btn"
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-400 transition-colors"
            >
              {settings.darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            {currentUser && (
              <div className="flex items-center gap-3 border-l border-slate-200 dark:border-zinc-800 pl-4">
                <div className="text-right hidden md:block">
                  <p className="text-xs font-semibold text-slate-700 dark:text-zinc-300">Admin Staff</p>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono">{currentUser}</p>
                </div>
                <button
                  id="header-logout-btn"
                  onClick={logout}
                  className="p-2 rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main layout container */}
        <div className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8">
          {children}
        </div>
      </div>
    );
  }

  // Mobile Mock Android Frame
  return (
    <div className="min-h-screen bg-slate-900 dark:bg-black text-slate-800 dark:text-slate-100 flex flex-col md:flex-row items-center justify-center gap-8 p-4 font-sans selection:bg-emerald-600 selection:text-white transition-colors duration-200">
      
      {/* Side Information Rail on Desktop screen */}
      <div className="hidden lg:flex flex-col gap-5 text-white max-w-sm w-full bg-slate-800/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-slate-700 dark:border-zinc-800 backdrop-blur-md shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-600 text-white rounded-lg shadow-md">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-emerald-400 font-sans">
              LifeCare Pharmacy
            </h1>
            <p className="text-xs text-slate-400 font-mono">Android Application Mock</p>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          You are viewing <strong>LifeCare Pharmacy Management System</strong> running on a high-fidelity simulated Android Mobile device. All features are fully functional.
        </p>

        <div className="border-t border-slate-700 my-1"></div>

        <div className="flex flex-col gap-2">
          <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest font-bold">Quick Switcher</div>
          <button
            id="rail-desktop-switch"
            onClick={() => setViewMode("desktop")}
            className="flex items-center gap-2 justify-center w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-all shadow-md shadow-emerald-900/40"
          >
            <Monitor className="w-4 h-4" />
            <span>Switch to Desktop View</span>
          </button>
        </div>

        <div className="border-t border-slate-700 my-1"></div>

        <div className="flex flex-col gap-1 text-[11px] text-slate-400 font-mono">
          <div className="flex justify-between"><span>Platform:</span><span className="text-slate-200 font-bold">Android 14 (API 34)</span></div>
          <div className="flex justify-between"><span>Framework:</span><span className="text-slate-200 font-bold">Flutter + Provider</span></div>
          <div className="flex justify-between"><span>Database:</span><span className="text-slate-200 font-bold">Cloud Firestore</span></div>
          <div className="flex justify-between"><span>Theme Mode:</span><span className="text-slate-200 font-bold capitalize">{settings.darkMode ? "Dark Mode" : "Light Mode"}</span></div>
        </div>
      </div>

      {/* Simulated Smartphone Body */}
      <div className="relative mx-auto bg-[#18181B] p-3.5 rounded-[48px] shadow-2xl border-4 border-[#3F3F46] max-w-[395px] w-full min-h-[820px] flex flex-col items-stretch overflow-hidden">
        
        {/* Punch Hole Camera & Speaker */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#18181B] rounded-2xl z-50 flex items-center justify-between px-4">
          <div className="w-3.5 h-3.5 rounded-full bg-[#27272A] border border-[#3F3F46] flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-[#09090B] rounded-full"></div>
          </div>
          <div className="w-12 h-1 bg-[#27272A] rounded-full"></div>
        </div>

        {/* Inner Phone Screen */}
        <div className="relative flex-1 bg-white dark:bg-zinc-950 rounded-[38px] overflow-hidden flex flex-col border border-neutral-800/20 shadow-inner z-10 select-none">
          
          {/* Android Status Bar */}
          <div className="h-10 bg-slate-50 dark:bg-zinc-900/80 backdrop-blur-md px-6 flex items-end justify-between pb-1.5 text-[11px] font-bold text-slate-700 dark:text-zinc-300 z-40 transition-colors">
            <span className="font-mono tracking-tight">{getSystemTime()}</span>
            
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Actual Application Content */}
          <div className="flex-1 flex flex-col overflow-hidden relative">
            {children}
          </div>

          {/* Android Navigation Bar Gestures */}
          <div className="h-6 bg-slate-50 dark:bg-zinc-900/90 backdrop-blur-md flex items-center justify-center z-40 transition-colors">
            <div className="w-28 h-1 bg-slate-400 dark:bg-zinc-600 rounded-full"></div>
          </div>

        </div>

        {/* Shadow Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-black/25 to-transparent pointer-events-none rounded-b-[48px] z-50"></div>
      </div>

      {/* Mini Helper for smaller screens */}
      <div className="lg:hidden flex flex-col items-center gap-3 w-full max-w-xs mt-2 text-center">
        <button
          id="mini-desktop-switch"
          onClick={() => setViewMode("desktop")}
          className="flex items-center gap-2 justify-center w-full py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-all"
        >
          <Monitor className="w-4 h-4" />
          <span>Switch to Responsive Web</span>
        </button>
      </div>

    </div>
  );
};
