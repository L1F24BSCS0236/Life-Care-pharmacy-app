import React, { useState } from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { CATEGORIES } from "../data/mockData";
import { BarChart3, TrendingUp, DollarSign, Pill, AlertOctagon, RefreshCw, Calendar, ArrowUpRight, Award, Flame } from "lucide-react";

export const Reports: React.FC = () => {
  const { sales, medicines, settings } = usePharmacy();
  const [reportType, setReportType] = useState<"sales" | "inventory" | "expiry">("sales");

  // Calculations for Stats
  const totalRevenue = sales.reduce((sum, s) => sum + s.grandTotal, 0);
  const totalDiscount = sales.reduce((sum, s) => sum + s.discount, 0);
  
  // Total profit calculation (selling price - purchase price * sold quantity)
  const calculateTotalProfit = () => {
    let profit = 0;
    sales.forEach(sale => {
      sale.medicines.forEach(item => {
        const med = medicines.find(m => m.id === item.medicineId);
        const buyPrice = med ? med.purchasePrice : item.sellingPrice * 0.6; // fallback 40% margin
        profit += (item.sellingPrice - buyPrice) * item.quantity;
      });
    });
    return profit;
  };
  const totalProfit = calculateTotalProfit();

  // 1. Line Chart Data: Last 7 Days Sales
  const getSevenDaySales = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      
      const salesOnDay = sales.filter(s => s.date.startsWith(dateStr));
      const revenue = salesOnDay.reduce((sum, s) => sum + s.grandTotal, 0);
      
      const dayName = d.toLocaleDateString([], { weekday: "short" });
      days.push({ day: dayName, revenue, date: dateStr });
    }
    return days;
  };
  
  const sevenDaySalesData = getSevenDaySales();
  const maxSalesVal = Math.max(...sevenDaySalesData.map(d => d.revenue), 10);

  // 2. Bar Chart Data: Medicines Category distribution in inventory
  const getCategoryCounts = () => {
    return CATEGORIES.map(cat => {
      const count = medicines.filter(m => m.category === cat).length;
      return { category: cat, count };
    }).sort((a, b) => b.count - a.count);
  };
  const categoryCounts = getCategoryCounts();
  const maxCategoryCount = Math.max(...categoryCounts.map(c => c.count), 1);

  // 3. Expiry Profile
  const today = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(today.getDate() + 30);
  
  const expiredCount = medicines.filter(m => new Date(m.expiryDate) <= today).length;
  const expiringCount = medicines.filter(m => {
    const exp = new Date(m.expiryDate);
    return exp > today && exp <= thirtyDaysFromNow;
  }).length;
  const safeCount = medicines.length - (expiredCount + expiringCount);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
      
      {/* Header and switcher */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Analytical Reports</h2>
          <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">Explore revenue streams and drug expiration risk matrix</p>
        </div>

        <div className="bg-slate-100 dark:bg-zinc-800 p-1 rounded-xl flex gap-1 w-full md:w-auto shrink-0">
          <button
            onClick={() => setReportType("sales")}
            className={`flex-1 md:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-tight transition-all ${
              reportType === "sales"
                ? "bg-white dark:bg-zinc-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                : "text-slate-500 dark:text-zinc-400"
            }`}
          >
            Sales
          </button>
          <button
            onClick={() => setReportType("inventory")}
            className={`flex-1 md:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-tight transition-all ${
              reportType === "inventory"
                ? "bg-white dark:bg-zinc-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                : "text-slate-500 dark:text-zinc-400"
            }`}
          >
            Inventory
          </button>
          <button
            onClick={() => setReportType("expiry")}
            className={`flex-1 md:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-tight transition-all ${
              reportType === "expiry"
                ? "bg-white dark:bg-zinc-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                : "text-slate-500 dark:text-zinc-400"
            }`}
          >
            Expiry
          </button>
        </div>
      </div>

      {/* STATS DECK */}
      {reportType === "sales" && (
        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-slate-100 dark:border-zinc-800 flex flex-col gap-1.5 shadow-3xs">
            <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Gross Turnover</span>
            <div className="flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs md:text-sm font-black text-slate-800 dark:text-slate-200">
                {settings.currency}{totalRevenue.toFixed(1)}
              </span>
            </div>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-slate-100 dark:border-zinc-800 flex flex-col gap-1.5 shadow-3xs">
            <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Discounted Out</span>
            <div className="flex items-center gap-1 text-rose-500">
              <span className="text-xs md:text-sm font-black">
                {settings.currency}{totalDiscount.toFixed(1)}
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-slate-100 dark:border-zinc-800 flex flex-col gap-1.5 shadow-3xs">
            <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Net Profit (est)</span>
            <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="text-xs md:text-sm font-black">
                {settings.currency}{totalProfit.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* RENDERED CHARTS AREA */}
      <div className="flex-1 flex flex-col bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800">
        
        {/* 1. SALES REPORT VIEW */}
        {reportType === "sales" && (
          <div className="flex-1 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">7-Day Sales Volume</h3>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded-md">Live Sync</span>
            </div>

            {/* Custom SVG Line Area Graph */}
            <div className="flex-1 min-h-48 relative flex items-end">
              <svg viewBox="0 0 500 180" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-800" />
                <line x1="0" y1="90" x2="500" y2="90" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-800" />
                <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-800" />

                {/* Plot Area Area/Line path */}
                {(() => {
                  const points = sevenDaySalesData.map((d, i) => {
                    const x = (i / 6) * 480 + 10;
                    const y = 150 - (d.revenue / maxSalesVal) * 110;
                    return { x, y };
                  });

                  const linePath = `M ${points.map(p => `${p.x},${p.y}`).join(" L ")}`;
                  const fillPath = `${linePath} L ${points[points.length-1].x},150 L ${points[0].x},150 Z`;

                  return (
                    <>
                      {/* Area Fill */}
                      <path d={fillPath} fill="url(#areaGrad)" />
                      
                      {/* Line Stroke */}
                      <path d={linePath} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                      {/* Coordinates Nodes circles */}
                      {points.map((p, i) => (
                        <g key={i} className="group cursor-pointer">
                          <circle cx={p.x} cy={p.y} r="5" fill="#ffffff" stroke="#10b981" strokeWidth="3.5" />
                          
                          {/* Tooltip text */}
                          <text 
                            x={p.x} 
                            y={p.y - 12} 
                            fontSize="9" 
                            fontFamily="monospace" 
                            fontWeight="bold" 
                            fill="#10b981" 
                            textAnchor="middle"
                            className="opacity-90 dark:fill-emerald-400"
                          >
                            {settings.currency}{sevenDaySalesData[i].revenue.toFixed(0)}
                          </text>
                        </g>
                      ))}
                    </>
                  );
                })()}

              </svg>
            </div>

            {/* Custom Horizontal Labels row */}
            <div className="flex justify-between px-2 text-[9px] text-slate-400 font-bold font-mono border-t border-slate-50 dark:border-zinc-850 pt-2 shrink-0">
              {sevenDaySalesData.map((d, i) => (
                <span key={i} className="text-center w-12 truncate">{d.day}</span>
              ))}
            </div>
          </div>
        )}

        {/* 2. INVENTORY REPORT VIEW */}
        {reportType === "inventory" && (
          <div className="flex-1 flex flex-col justify-between gap-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">Medicines Category Proportions</h3>

            <div className="flex-1 flex flex-col gap-3 justify-center">
              {categoryCounts.slice(0, 5).map((cat, i) => {
                const percent = (cat.count / maxCategoryCount) * 100;
                return (
                  <div key={cat.category} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-600 dark:text-zinc-300">
                      <span>{cat.category}</span>
                      <span className="font-mono">{cat.count} Formulas</span>
                    </div>

                    <div className="w-full h-2.5 bg-slate-50 dark:bg-zinc-800 rounded-full overflow-hidden border border-slate-100 dark:border-zinc-800/60">
                      <div 
                        className="h-full bg-emerald-500 rounded-full" 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. EXPIRY COMPLIANCE REPORT */}
        {reportType === "expiry" && (
          <div className="flex-1 flex flex-col justify-between gap-4 text-center">
            <h3 className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest text-left">Expiry Risk Matrix</h3>

            {/* Expired donut/gauge and counters */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6">
              
              {/* Radial donut indicators */}
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="10" fill="transparent" className="dark:stroke-zinc-800" />
                  
                  {/* Safe Segment (Green) */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    stroke="#10b981" 
                    strokeWidth="10" 
                    fill="transparent" 
                    strokeDasharray="251.2" 
                    strokeDashoffset={(251.2 * (medicines.length - (expiredCount + expiringCount))) / (medicines.length || 1)} 
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-black text-slate-800 dark:text-slate-100 font-sans">
                    {medicines.length}
                  </span>
                  <span className="text-[8px] uppercase text-slate-400 font-black">Medicines</span>
                </div>
              </div>

              {/* Legend boxes */}
              <div className="grid grid-cols-3 gap-2 w-full max-w-xs text-left">
                <div className="bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 p-2 rounded-xl text-center">
                  <p className="text-[9px] text-slate-400 uppercase font-black">Expired</p>
                  <p className="text-xs font-black text-rose-500 mt-0.5">{expiredCount}</p>
                </div>
                <div className="bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 p-2 rounded-xl text-center">
                  <p className="text-[9px] text-slate-400 uppercase font-black">Near Exp</p>
                  <p className="text-xs font-black text-amber-500 mt-0.5">{expiringCount}</p>
                </div>
                <div className="bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 p-2 rounded-xl text-center">
                  <p className="text-[9px] text-slate-400 uppercase font-black">Safe</p>
                  <p className="text-xs font-black text-emerald-500 mt-0.5">{safeCount}</p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
};
