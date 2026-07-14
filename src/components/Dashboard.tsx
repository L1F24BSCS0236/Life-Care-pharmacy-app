import React from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Pill, AlertCircle, AlertOctagon, TrendingUp, Coins, ArrowRight, Zap, Plus, ShoppingCart, BarChart3, Clock, AlertTriangle } from "lucide-react";

export const Dashboard: React.FC = () => {
  const { medicines, sales, setTab, settings } = usePharmacy();

  // Calculations for Stats
  const totalMedicines = medicines.length;
  
  const lowStockMedicines = medicines.filter(
    (m) => m.quantity > 0 && m.quantity < 10
  ).length;

  const outOfStockMedicines = medicines.filter(
    (m) => m.quantity === 0
  ).length;

  // Today's Sales Calculation
  const getTodaySales = () => {
    const todayStr = new Date().toISOString().split("T")[0];
    return sales.filter(s => s.date.startsWith(todayStr));
  };

  const todaySalesList = getTodaySales();
  const todaySalesCount = todaySalesList.length;
  const todayRevenue = todaySalesList.reduce((sum, s) => sum + s.grandTotal, 0);

  // Total Lifetime Revenue
  const totalRevenue = sales.reduce((sum, s) => sum + s.grandTotal, 0);

  // Recent 4 Transactions
  const recentSales = sales.slice(0, 4);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
      
      {/* Dynamic Ambient Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-emerald-950 p-5 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-[-10%] top-[-20%] w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase w-fit mb-2">
            <Zap className="w-3 h-3 text-amber-300 fill-amber-300" />
            <span>Pharmacist Desk</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold font-sans">Welcome to LifeCare</h2>
          <p className="text-xs text-emerald-100/95 font-medium mt-1">
            Real-time stocks and billing are synchronized.
          </p>
        </div>
      </div>

      {/* Primary KPI Grid (Responsive 2 columns on mobile, 4 on desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Catalog */}
        <div 
          onClick={() => setTab("medicines")}
          className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-xs hover:border-emerald-500/50 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl group-hover:scale-105 transition-transform">
              <Pill className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 font-mono">Catalog</span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-zinc-500 font-medium">Total Medicines</p>
          <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1 font-sans">{totalMedicines}</h3>
        </div>

        {/* Low Stock KPI */}
        <div 
          onClick={() => setTab("inventory")}
          className={`bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-xs hover:shadow-md transition-all cursor-pointer group ${
            lowStockMedicines > 0 ? "hover:border-amber-500/50" : "hover:border-emerald-500/50"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2.5 rounded-xl group-hover:scale-105 transition-transform ${
              lowStockMedicines > 0 
                ? "bg-amber-50 dark:bg-amber-950/40 text-amber-500" 
                : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400"
            }`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 font-mono">Alerts</span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-zinc-500 font-medium">Low Stock</p>
          <h3 className={`text-2xl font-black mt-1 font-sans ${
            lowStockMedicines > 0 ? "text-amber-500" : "text-slate-800 dark:text-slate-100"
          }`}>{lowStockMedicines}</h3>
        </div>

        {/* Out of Stock KPI */}
        <div 
          onClick={() => setTab("inventory")}
          className={`bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-xs hover:shadow-md transition-all cursor-pointer group ${
            outOfStockMedicines > 0 ? "hover:border-rose-500/50" : "hover:border-emerald-500/50"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2.5 rounded-xl group-hover:scale-105 transition-transform ${
              outOfStockMedicines > 0 
                ? "bg-rose-50 dark:bg-rose-950/40 text-rose-500" 
                : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400"
            }`}>
              <AlertOctagon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 font-mono">Critical</span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-zinc-500 font-medium">Out of Stock</p>
          <h3 className={`text-2xl font-black mt-1 font-sans ${
            outOfStockMedicines > 0 ? "text-rose-500" : "text-slate-800 dark:text-slate-100"
          }`}>{outOfStockMedicines}</h3>
        </div>

        {/* Revenue KPI */}
        <div 
          onClick={() => setTab("sales")}
          className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-xs hover:border-emerald-500/50 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl group-hover:scale-105 transition-transform">
              <Coins className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 font-mono">Revenue</span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-zinc-500 font-medium">Today's Sales</p>
          <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1 font-sans">
            {settings.currency}{todayRevenue.toFixed(2)}
          </h3>
        </div>

      </div>

      {/* Quick Interactive Command Desk */}
      <div className="bg-slate-50 dark:bg-zinc-900/40 border border-slate-150 dark:border-zinc-800/80 p-4 rounded-2xl">
        <h4 className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-3">Quick Actions</h4>
        <div className="grid grid-cols-3 gap-3">
          <button
            id="quick-billing-btn"
            onClick={() => setTab("billing")}
            className="flex flex-col items-center justify-center p-3.5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800/60 rounded-xl hover:border-emerald-500 text-center transition-all cursor-pointer shadow-2xs group"
          >
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-lg mb-2 group-hover:scale-110 transition-transform">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700 dark:text-zinc-300">New Bill</span>
          </button>

          <button
            id="quick-add-med-btn"
            onClick={() => {
              setTab("medicines");
              // We'll communicate to that tab to open add medicine dialog
              setTimeout(() => {
                const addBtn = document.getElementById("open-add-medicine-modal");
                if (addBtn) addBtn.click();
              }, 150);
            }}
            className="flex flex-col items-center justify-center p-3.5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800/60 rounded-xl hover:border-emerald-500 text-center transition-all cursor-pointer shadow-2xs group"
          >
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-lg mb-2 group-hover:scale-110 transition-transform">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700 dark:text-zinc-300">Add Med</span>
          </button>

          <button
            id="quick-reports-btn"
            onClick={() => setTab("reports")}
            className="flex flex-col items-center justify-center p-3.5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800/60 rounded-xl hover:border-emerald-500 text-center transition-all cursor-pointer shadow-2xs group"
          >
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-lg mb-2 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700 dark:text-zinc-300">Reports</span>
          </button>
        </div>
      </div>

      {/* Recent Activity Logs */}
      <div className="flex-1 flex flex-col min-h-64">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Recent Checkouts</h3>
          </div>
          <button 
            id="view-all-sales-btn"
            onClick={() => setTab("sales")}
            className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>All Sales</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentSales.length === 0 ? (
          <div className="flex-1 border-2 border-dashed border-slate-100 dark:border-zinc-800/60 rounded-2xl flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-900/10">
            <ShoppingCart className="w-10 h-10 text-slate-300 dark:text-zinc-700 mb-2.5" />
            <p className="text-xs font-semibold text-slate-400 dark:text-zinc-500">No transactions recorded yet</p>
            <p className="text-[11px] text-slate-300 dark:text-zinc-600 mt-0.5">Use the billing terminal to check out medicines.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-1">
            {recentSales.map((sale) => (
              <div 
                key={sale.invoiceId}
                onClick={() => {
                  setTab("sales");
                  // Trigger open details in sales tab
                  setTimeout(() => {
                    const invoiceCard = document.getElementById(`sale-card-${sale.invoiceId}`);
                    if (invoiceCard) invoiceCard.click();
                  }, 150);
                }}
                className="bg-white dark:bg-zinc-900 p-3.5 rounded-xl border border-slate-100 dark:border-zinc-800/60 shadow-2xs hover:shadow-xs hover:border-slate-200 dark:hover:border-zinc-800 flex items-center justify-between gap-4 cursor-pointer transition-all active:scale-[0.99]"
              >
                <div className="flex flex-col gap-1 overflow-hidden min-w-0">
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {sale.invoiceId}
                  </span>
                  <div className="text-[11px] text-slate-400 dark:text-zinc-500 truncate">
                    {sale.medicines.map(m => `${m.medicineName} (x${m.quantity})`).join(", ")}
                  </div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-600 font-mono">
                    {new Date(sale.date).toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })}
                  </span>
                </div>

                <div className="text-right shrink-0 flex flex-col items-end gap-0.5">
                  <span className="text-xs font-black text-slate-700 dark:text-zinc-200 font-sans">
                    {settings.currency}{sale.grandTotal.toFixed(2)}
                  </span>
                  <span className="text-[9px] bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 px-1.5 py-0.5 rounded-md font-semibold">
                    {sale.customerName ? sale.customerName.split(" ")[0] : "Retail"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
