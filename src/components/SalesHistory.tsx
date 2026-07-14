import React, { useState } from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Sale } from "../types";
import { Search, Calendar, FileText, ChevronRight, X, Printer, Barcode, DollarSign, ArrowLeft } from "lucide-react";

export const SalesHistory: React.FC = () => {
  const { sales, settings } = usePharmacy();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  // Group Sales by Date
  const filteredSales = sales.filter(s => {
    const matchesQuery = 
      s.invoiceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.customerName && s.customerName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      s.medicines.some(m => m.medicineName.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesQuery;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative">
      
      {/* Header */}
      <div className="p-4 md:p-6 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800 shrink-0">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Checkout History</h2>
        <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">Lookup previous transactions and audit receipt tickets</p>
      </div>

      {/* Search Input */}
      <div className="p-4 bg-slate-50 dark:bg-zinc-900/30 border-b border-slate-100 dark:border-zinc-800/80 shrink-0">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-zinc-500" />
          <input
            id="sales-history-search"
            type="text"
            placeholder="Search by invoice number, customer name, or brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs text-slate-800 dark:text-zinc-200 focus:outline-hidden focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Sales Transactions Feed */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {filteredSales.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400 dark:text-zinc-600 mt-12">
            <FileText className="w-12 h-12 mb-3 text-slate-250 dark:text-zinc-800" />
            <p className="text-xs font-semibold">No sales matches your search</p>
            <p className="text-[10px] mt-0.5">Double check the invoice identifier or formula.</p>
          </div>
        ) : (
          filteredSales.map((sale) => (
            <div
              id={`sale-card-${sale.invoiceId}`}
              key={sale.invoiceId}
              onClick={() => setSelectedSale(sale)}
              className="bg-white dark:bg-zinc-900 p-3.5 rounded-xl border border-slate-100 dark:border-zinc-850/60 shadow-3xs hover:border-slate-200 dark:hover:border-zinc-800 transition-all flex items-center justify-between gap-4 cursor-pointer active:scale-[0.99]"
            >
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {sale.invoiceId}
                  </span>
                  <span className="text-[9px] bg-slate-50 dark:bg-zinc-850 text-slate-500 dark:text-zinc-400 font-bold px-1.5 py-0.5 rounded-md uppercase">
                    {sale.customerName ? sale.customerName.split(" ")[0] : "Walk-in"}
                  </span>
                </div>
                
                {/* Medicines List summary preview */}
                <p className="text-[11px] text-slate-400 dark:text-zinc-500 truncate font-medium">
                  {sale.medicines.map(m => `${m.medicineName} (x${m.quantity})`).join(", ")}
                </p>

                {/* Local Date text */}
                <span className="text-[10px] text-slate-400 dark:text-zinc-650 font-mono flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-350" />
                  <span>{new Date(sale.date).toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs md:text-sm font-black text-slate-700 dark:text-zinc-200">
                  {settings.currency}{sale.grandTotal.toFixed(2)}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-300 dark:text-zinc-700" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* DETAIL LOOKUP MODAL */}
      {selectedSale && (
        <div className="absolute inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-xs p-5 shadow-2xl flex flex-col max-h-[90%] border border-neutral-300">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-2 border-b border-dashed border-neutral-200 shrink-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Historical Audit Card</span>
              <button 
                id="close-sale-details-modal"
                onClick={() => setSelectedSale(null)}
                className="p-1 hover:bg-slate-100 rounded-full text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Receipt Content Area (Scrollable thermal styling) */}
            <div className="flex-1 overflow-y-auto py-4 font-mono text-[10px] text-zinc-900 flex flex-col items-stretch text-center">
              
              <div className="mb-3">
                <h3 className="font-sans font-black text-xs uppercase tracking-widest text-slate-800">{settings.pharmacyName}</h3>
                <p className="text-[9px] text-zinc-500 mt-0.5">Licensed Pharmacists & Clinicians</p>
                <p className="text-[8px] text-zinc-400">100 Healthcare Blvd, Floor 1</p>
              </div>

              {/* Bill Details */}
              <div className="text-left border-b border-dashed border-neutral-200 pb-2 mb-2 flex flex-col gap-0.5 text-zinc-600">
                <div>Invoice: <span className="font-bold text-zinc-900">{selectedSale.invoiceId}</span></div>
                <div>Date: {new Date(selectedSale.date).toLocaleString()}</div>
                <div>Client: {selectedSale.customerName || "RETAIL WALK-IN"}</div>
                <div>Staff: Admin Pharmacist</div>
              </div>

              {/* Items Table */}
              <div className="border-b border-dashed border-neutral-200 pb-2 mb-2">
                <div className="flex justify-between font-bold border-b border-neutral-100 pb-1 text-zinc-700">
                  <span className="w-1/2 text-left">Item Name</span>
                  <span className="w-1/6 text-center">Qty</span>
                  <span className="w-1/3 text-right">Price</span>
                </div>
                
                <div className="flex flex-col gap-1.5 pt-1.5">
                  {selectedSale.medicines.map(m => (
                    <div key={m.medicineId} className="flex justify-between text-zinc-800">
                      <div className="w-1/2 text-left truncate flex flex-col">
                        <span className="font-bold">{m.medicineName}</span>
                        <span className="text-[8px] text-neutral-500 font-mono truncate">{m.genericName}</span>
                      </div>
                      <span className="w-1/6 text-center">x{m.quantity}</span>
                      <span className="w-1/3 text-right">{settings.currency}{m.subtotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total calculations */}
              <div className="flex flex-col gap-1 text-left px-2 mb-3">
                <div className="flex justify-between"><span>Subtotal:</span><span>{settings.currency}{selectedSale.totalAmount.toFixed(2)}</span></div>
                {selectedSale.discount > 0 && (
                  <div className="flex justify-between text-zinc-500"><span>Discount:</span><span>-{settings.currency}{selectedSale.discount.toFixed(2)}</span></div>
                )}
                <div className="flex justify-between"><span>Tax Charge:</span><span>+{settings.currency}{selectedSale.tax.toFixed(2)}</span></div>
                <div className="border-b border-neutral-100 my-1"></div>
                <div className="flex justify-between font-bold text-xs text-zinc-900">
                  <span>GRAND TOTAL:</span>
                  <span>{settings.currency}{selectedSale.grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Simulated thermal printer barcode & footer */}
              <div className="mt-4 flex flex-col items-center">
                <div className="w-40 h-8 flex items-center justify-center relative overflow-hidden bg-white mb-1">
                  <Barcode className="w-full h-full text-zinc-900 scale-x-125" />
                </div>
                <span className="text-[8px] font-mono tracking-widest text-zinc-400">{selectedSale.invoiceId}</span>
              </div>

            </div>

            {/* Modal actions */}
            <div className="flex gap-2.5 mt-3 border-t border-neutral-200 pt-3 shrink-0">
              <button
                id="details-close-btn"
                onClick={() => setSelectedSale(null)}
                className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-bold text-xs rounded-xl transition-all"
              >
                Back to Feed
              </button>
              <button
                id="details-print-btn"
                onClick={handlePrint}
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs rounded-xl shadow-md shadow-emerald-600/10 transition-all flex items-center justify-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Bill</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
