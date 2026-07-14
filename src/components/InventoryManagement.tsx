import React, { useState } from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { AlertCircle, AlertOctagon, Calendar, Package, Trash2, ArrowUpRight, Search, CheckCircle, ChevronRight, ShieldAlert, History } from "lucide-react";

export const InventoryManagement: React.FC = () => {
  const { medicines, deleteMedicine, settings, updateMedicine } = usePharmacy();
  const [activeSubTab, setActiveSubTab] = useState<"all" | "low_stock" | "out_of_stock" | "expiring_soon" | "expired">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const today = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(today.getDate() + 30);

  // Status lists
  const lowStock = medicines.filter(m => m.quantity > 0 && m.quantity < 10);
  const outOfStock = medicines.filter(m => m.quantity === 0);
  
  const expiringSoon = medicines.filter(m => {
    const expDate = new Date(m.expiryDate);
    return expDate > today && expDate <= thirtyDaysFromNow;
  });

  const expired = medicines.filter(m => {
    const expDate = new Date(m.expiryDate);
    return expDate <= today;
  });

  // Render lists based on active sub tab
  const getSubTabMedicines = () => {
    switch (activeSubTab) {
      case "low_stock":
        return lowStock;
      case "out_of_stock":
        return outOfStock;
      case "expiring_soon":
        return expiringSoon;
      case "expired":
        return expired;
      default:
        return medicines;
    }
  };

  const filteredMedicines = getSubTabMedicines().filter(m =>
    m.medicineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.batchNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      
      {/* Header and overview stats card */}
      <div className="p-4 md:p-6 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800 shrink-0">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Inventory Inspector</h2>
        <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">Audit batches, stock levels, and safety compliance</p>
        
        {/* Quick horizontal summaries */}
        <div className="grid grid-cols-4 gap-2 mt-4">
          <button 
            onClick={() => setActiveSubTab("all")}
            className={`p-2 rounded-xl text-center border transition-all ${
              activeSubTab === "all" 
                ? "bg-slate-100 border-slate-200 dark:bg-zinc-800 dark:border-zinc-700" 
                : "bg-white border-slate-100 dark:bg-zinc-900 dark:border-zinc-900/40"
            }`}
          >
            <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-bold uppercase">Total</p>
            <p className="text-sm font-black text-slate-700 dark:text-zinc-200 mt-0.5">{medicines.length}</p>
          </button>

          <button 
            onClick={() => setActiveSubTab("low_stock")}
            className={`p-2 rounded-xl text-center border transition-all ${
              activeSubTab === "low_stock" 
                ? "bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900" 
                : "bg-white border-slate-100 dark:bg-zinc-900 dark:border-zinc-900/40"
            }`}
          >
            <p className="text-[10px] text-amber-500 dark:text-amber-400 font-bold uppercase">Low</p>
            <p className="text-sm font-black text-amber-500 mt-0.5">{lowStock.length}</p>
          </button>

          <button 
            onClick={() => setActiveSubTab("out_of_stock")}
            className={`p-2 rounded-xl text-center border transition-all ${
              activeSubTab === "out_of_stock" 
                ? "bg-rose-50 border-rose-200 dark:bg-rose-950/20 dark:border-rose-900" 
                : "bg-white border-slate-100 dark:bg-zinc-900 dark:border-zinc-900/40"
            }`}
          >
            <p className="text-[10px] text-rose-500 dark:text-rose-400 font-bold uppercase">Out</p>
            <p className="text-sm font-black text-rose-500 mt-0.5">{outOfStock.length}</p>
          </button>

          <button 
            onClick={() => setActiveSubTab("expiring_soon")}
            className={`p-2 rounded-xl text-center border transition-all ${
              activeSubTab === "expiring_soon" 
                ? "bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900" 
                : "bg-white border-slate-100 dark:bg-zinc-900 dark:border-zinc-900/40"
            }`}
          >
            <p className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">Exp 30d</p>
            <p className="text-sm font-black text-amber-600 dark:text-amber-400 mt-0.5">{expiringSoon.length}</p>
          </button>
        </div>
      </div>

      {/* Filter and search bar */}
      <div className="p-4 bg-slate-50 dark:bg-zinc-900/30 border-b border-slate-100 dark:border-zinc-800/80 shrink-0 flex flex-col gap-2">
        
        {/* Secondary Category switcher button capsules */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setActiveSubTab("all")}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-tight shrink-0 transition-all ${
              activeSubTab === "all"
                ? "bg-emerald-600 text-white"
                : "bg-white dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800"
            }`}
          >
            All Batches
          </button>
          <button
            onClick={() => setActiveSubTab("low_stock")}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-tight shrink-0 transition-all ${
              activeSubTab === "low_stock"
                ? "bg-amber-500 text-white"
                : "bg-white dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800"
            }`}
          >
            Low Stock ({lowStock.length})
          </button>
          <button
            onClick={() => setActiveSubTab("out_of_stock")}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-tight shrink-0 transition-all ${
              activeSubTab === "out_of_stock"
                ? "bg-rose-500 text-white"
                : "bg-white dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800"
            }`}
          >
            Out of Stock ({outOfStock.length})
          </button>
          <button
            onClick={() => setActiveSubTab("expiring_soon")}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-tight shrink-0 transition-all ${
              activeSubTab === "expiring_soon"
                ? "bg-amber-600 text-white"
                : "bg-white dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800"
            }`}
          >
            Expiring Soon ({expiringSoon.length})
          </button>
          <button
            onClick={() => setActiveSubTab("expired")}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold tracking-tight shrink-0 transition-all ${
              activeSubTab === "expired"
                ? "bg-rose-700 text-white"
                : "bg-white dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800"
            }`}
          >
            Expired ({expired.length})
          </button>
        </div>

        {/* Input search */}
        <div className="relative mt-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-zinc-500" />
          <input
            id="inventory-search"
            type="text"
            placeholder="Search filtered items by name or batch..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs text-slate-850 dark:text-zinc-200 focus:outline-hidden focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Main Stock Table / Card list */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {filteredMedicines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-900/10 rounded-2xl border-2 border-dashed border-slate-100 dark:border-zinc-800/40">
            <CheckCircle className="w-10 h-10 text-emerald-500 mb-2" />
            <p className="text-xs font-semibold text-slate-600 dark:text-zinc-300">Compliance fully clear!</p>
            <p className="text-[11px] text-slate-400 dark:text-zinc-500 mt-0.5">No critical alarms matching this filter criteria.</p>
          </div>
        ) : (
          filteredMedicines.map(med => {
            const isOutOfStock = med.quantity === 0;
            const isLowStock = med.quantity > 0 && med.quantity < 10;
            const expDate = new Date(med.expiryDate);
            const isExpired = expDate <= today;
            const isExpiringSoon = expDate > today && expDate <= thirtyDaysFromNow;

            return (
              <div
                key={med.id}
                className="bg-white dark:bg-zinc-900 p-3.5 rounded-xl border border-slate-100 dark:border-zinc-800/60 flex items-stretch gap-4 shadow-2xs hover:border-slate-200 dark:hover:border-zinc-800 transition-all"
              >
                {/* Left Indicator Ribbon */}
                <div className={`w-1.5 rounded-full shrink-0 ${
                  isExpired 
                    ? "bg-rose-700 animate-pulse" 
                    : isOutOfStock 
                    ? "bg-rose-500" 
                    : isLowStock || isExpiringSoon
                    ? "bg-amber-500"
                    : "bg-emerald-500"
                }`}></div>

                {/* Content Area */}
                <div className="flex-1 flex flex-col justify-between gap-2.5 min-w-0">
                  {/* Brand name */}
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs md:text-sm truncate">
                        {med.medicineName}
                      </h4>
                      <span className="text-[9px] font-mono font-bold text-slate-400">
                        {med.batchNumber}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-zinc-500 truncate font-mono mt-0.5">
                      {med.genericName}
                    </p>
                  </div>

                  {/* Stock counter & expiry flags */}
                  <div className="flex items-center justify-between gap-4">
                    
                    {/* Stock level indicators */}
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-bold uppercase tracking-wider">Level</span>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-xs font-black ${
                          isOutOfStock ? "text-rose-500" : isLowStock ? "text-amber-500" : "text-slate-700 dark:text-zinc-300"
                        }`}>
                          {med.quantity} Units
                        </span>
                        {isOutOfStock && <AlertOctagon className="w-3.5 h-3.5 text-rose-500" />}
                        {isLowStock && <AlertCircle className="w-3.5 h-3.5 text-amber-500" />}
                      </div>
                    </div>

                    {/* Expiry timeline */}
                    <div className="flex flex-col text-right">
                      <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-bold uppercase tracking-wider">Expiry Timeline</span>
                      <span className={`text-[11px] font-mono font-black ${
                        isExpired 
                          ? "text-rose-700 font-bold" 
                          : isExpiringSoon 
                          ? "text-amber-600 font-bold" 
                          : "text-slate-500 dark:text-zinc-400"
                      }`}>
                        {med.expiryDate}
                      </span>
                    </div>

                  </div>

                  {/* Immediate Quick Stock adjustment field */}
                  <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-slate-50 dark:border-zinc-850/60 mt-0.5">
                    
                    <div className="flex items-center gap-1 bg-slate-50 dark:bg-zinc-800 p-0.5 rounded-lg border border-slate-150 dark:border-zinc-850">
                      <button
                        id={`dec-stock-qty-${med.id}`}
                        onClick={() => updateMedicine(med.id, { quantity: Math.max(0, med.quantity - 10) })}
                        className="px-1.5 py-0.5 text-[10px] font-bold text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                        title="Reduce stock by 10"
                      >
                        -10
                      </button>
                      <span className="w-[1px] h-3 bg-slate-200 dark:bg-zinc-700"></span>
                      <button
                        id={`inc-stock-qty-${med.id}`}
                        onClick={() => updateMedicine(med.id, { quantity: med.quantity + 10 })}
                        className="px-1.5 py-0.5 text-[10px] font-bold text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                        title="Add stock by 10"
                      >
                        +10
                      </button>
                    </div>

                    {isExpired && (
                      <button
                        id={`remove-expired-medicine-${med.id}`}
                        onClick={() => deleteMedicine(med.id)}
                        className="flex items-center gap-1 text-[10px] font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 px-2 py-1 rounded-md"
                        title="Remove expired batch"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Dispose</span>
                      </button>
                    )}
                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
