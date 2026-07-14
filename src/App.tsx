/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { PharmacyProvider, usePharmacy } from "./context/PharmacyContext";
import { AndroidFrame } from "./components/AndroidFrame";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { MedicineManagement } from "./components/MedicineManagement";
import { InventoryManagement } from "./components/InventoryManagement";
import { BillingSystem } from "./components/BillingSystem";
import { SalesHistory } from "./components/SalesHistory";
import { Reports } from "./components/Reports";
import { NotificationsPanel } from "./components/NotificationsPanel";
import { Settings } from "./components/Settings";
import { 
  LayoutDashboard, 
  Pill, 
  ShoppingCart, 
  Bell, 
  Settings as SettingsIcon,
  FileText,
  BarChart3,
  Archive,
  ChevronRight,
  Shield,
  Menu
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const PharmacyAppContent: React.FC = () => {
  const { currentUser, currentTab, setTab, viewMode, notifications } = usePharmacy();
  const unreadNotifs = notifications.filter(n => !n.read).length;

  // 1. If not authenticated, render Login layout
  if (!currentUser) {
    return <Login />;
  }

  // 2. Select inner screen to display
  const renderTabContent = () => {
    switch (currentTab) {
      case "dashboard":
        return <Dashboard />;
      case "medicines":
        return <MedicineManagement />;
      case "inventory":
        return <InventoryManagement />;
      case "billing":
        return <BillingSystem />;
      case "sales":
        return <SalesHistory />;
      case "reports":
        return <Reports />;
      case "notifications":
        return <NotificationsPanel />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AndroidFrame>
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden h-full">
        
        {/* DESKTOP VIEWPORT: LEFT DRAWER SIDEBAR */}
        {viewMode === "desktop" && (
          <nav className="w-64 bg-white dark:bg-zinc-900 border-r border-slate-200 dark:border-zinc-800 flex flex-col justify-between shrink-0 font-sans">
            <div className="flex flex-col gap-1 p-4">
              <span className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest px-3 mb-2">Navigator</span>
              
              <button
                id="tab-btn-desktop-dashboard"
                onClick={() => setTab("dashboard")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "dashboard"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>Dashboard Home</span>
              </button>

              <button
                id="tab-btn-desktop-medicines"
                onClick={() => setTab("medicines")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "medicines"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <Pill className="w-4 h-4 shrink-0" />
                <span>Medicines Catalog</span>
              </button>

              <button
                id="tab-btn-desktop-inventory"
                onClick={() => setTab("inventory")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "inventory"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <Archive className="w-4 h-4 shrink-0" />
                <span>Stock Inventory</span>
              </button>

              <button
                id="tab-btn-desktop-billing"
                onClick={() => setTab("billing")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "billing"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <ShoppingCart className="w-4 h-4 shrink-0" />
                <span>Billing Terminal</span>
              </button>

              <button
                id="tab-btn-desktop-sales"
                onClick={() => setTab("sales")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "sales"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Sales Logs</span>
              </button>

              <button
                id="tab-btn-desktop-reports"
                onClick={() => setTab("reports")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "reports"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <BarChart3 className="w-4 h-4 shrink-0" />
                <span>Analytical Reports</span>
              </button>

              <button
                id="tab-btn-desktop-notifications"
                onClick={() => setTab("notifications")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "notifications"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <Bell className="w-4 h-4 shrink-0" />
                <span className="flex-1">Alert Center</span>
                {unreadNotifs > 0 && (
                  <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black animate-pulse">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              <button
                id="tab-btn-desktop-settings"
                onClick={() => setTab("settings")}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === "settings"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-400"
                    : "text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850"
                }`}
              >
                <SettingsIcon className="w-4 h-4 shrink-0" />
                <span>System Settings</span>
              </button>
            </div>

            {/* Bottom staff identification banner */}
            <div className="p-4 border-t border-slate-100 dark:border-zinc-850 text-center text-[11px] text-slate-400 font-medium">
              <p>Active Staff Workspace</p>
              <p className="font-mono text-emerald-600 dark:text-emerald-400 mt-0.5 font-bold">maarijiqbal40</p>
            </div>
          </nav>
        )}

        {/* ACTIVE SCREEN CONTENT FRAME */}
        <main className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-zinc-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* MOBILE VIEWPORT: BOTTOM NAVIGATION RAIL */}
        {viewMode === "mobile" && (
          <nav className="h-16 bg-slate-50/95 dark:bg-zinc-900/95 border-t border-slate-200 dark:border-zinc-800/80 backdrop-blur-md px-4 flex items-center justify-between shrink-0 z-45 font-sans pb-0.5">
            {/* Dashboard tab */}
            <button
              id="tab-btn-mobile-dashboard"
              onClick={() => setTab("dashboard")}
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-all cursor-pointer ${
                currentTab === "dashboard"
                  ? "text-emerald-600 dark:text-emerald-400 scale-105"
                  : "text-slate-400 dark:text-zinc-500 hover:text-slate-600"
              }`}
            >
              <LayoutDashboard className="w-5 h-5 shrink-0" />
              <span className="text-[9px] font-bold mt-0.5">Home</span>
            </button>

            {/* Medicines Tab */}
            <button
              id="tab-btn-mobile-medicines"
              onClick={() => setTab("medicines")}
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-all cursor-pointer ${
                currentTab === "medicines"
                  ? "text-emerald-600 dark:text-emerald-400 scale-105"
                  : "text-slate-400 dark:text-zinc-500 hover:text-slate-600"
              }`}
            >
              <Pill className="w-5 h-5 shrink-0" />
              <span className="text-[9px] font-bold mt-0.5">Catalog</span>
            </button>

            {/* Checkout Terminal */}
            <button
              id="tab-btn-mobile-billing"
              onClick={() => setTab("billing")}
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-all cursor-pointer ${
                currentTab === "billing"
                  ? "text-emerald-600 dark:text-emerald-400 scale-105"
                  : "text-slate-400 dark:text-zinc-500 hover:text-slate-600"
              }`}
            >
              <ShoppingCart className="w-5 h-5 shrink-0" />
              <span className="text-[9px] font-bold mt-0.5">Sell</span>
            </button>

            {/* System Alerts */}
            <button
              id="tab-btn-mobile-notifications"
              onClick={() => setTab("notifications")}
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-all cursor-pointer relative ${
                currentTab === "notifications"
                  ? "text-emerald-600 dark:text-emerald-400 scale-105"
                  : "text-slate-400 dark:text-zinc-500 hover:text-slate-600"
              }`}
            >
              <Bell className="w-5 h-5 shrink-0" />
              {unreadNotifs > 0 && (
                <span className="absolute top-1 right-2 bg-rose-500 text-white text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-black animate-pulse">
                  {unreadNotifs}
                </span>
              )}
              <span className="text-[9px] font-bold mt-0.5">Alerts</span>
            </button>

            {/* Settings Tab */}
            <button
              id="tab-btn-mobile-settings"
              onClick={() => setTab("settings")}
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-all cursor-pointer ${
                currentTab === "settings"
                  ? "text-emerald-600 dark:text-emerald-400 scale-105"
                  : "text-slate-400 dark:text-zinc-500 hover:text-slate-600"
              }`}
            >
              <SettingsIcon className="w-5 h-5 shrink-0" />
              <span className="text-[9px] font-bold mt-0.5">System</span>
            </button>
          </nav>
        )}

      </div>
    </AndroidFrame>
  );
};

export default function App() {
  return (
    <PharmacyProvider>
      <PharmacyAppContent />
    </PharmacyProvider>
  );
}
