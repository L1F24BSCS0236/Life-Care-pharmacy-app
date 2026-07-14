import React, { useState } from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Medicine, Sale } from "../types";
import { Search, Plus, Minus, Trash2, ShoppingCart, User, Percent, DollarSign, Calculator, Printer, Check, Receipt, X, ArrowLeft, Barcode } from "lucide-react";

export const BillingSystem: React.FC = () => {
  const { medicines, cart, addToCart, updateCartQty, removeFromCart, checkout, settings, clearCart } = usePharmacy();

  // Search & Checkout Form States
  const [searchQuery, setSearchQuery] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [discountVal, setDiscountVal] = useState(""); // absolute discount e.g. $5
  const [taxRateVal, setTaxRateVal] = useState(settings.taxRate.toString()); // default tax rate

  // Generated Invoice Receipt Modal
  const [lastGeneratedInvoice, setLastGeneratedInvoice] = useState<Sale | null>(null);

  // Filter available medicines with stock > 0
  const availableMedicines = medicines.filter(med => {
    const matchesSearch = 
      med.medicineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (med.barcode && med.barcode.includes(searchQuery)) ||
      med.companyName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch && med.quantity > 0;
  });

  // Calculate Running Totals for Cart Preview
  const subtotal = cart.reduce((sum, item) => sum + (item.medicine.sellingPrice * item.quantity), 0);
  const parsedDiscount = parseFloat(discountVal) || 0;
  const finalDiscount = Math.min(parsedDiscount, subtotal);
  const amountAfterDiscount = subtotal - finalDiscount;
  const parsedTaxRate = parseFloat(taxRateVal) || 0;
  const finalTax = amountAfterDiscount * (parsedTaxRate / 100);
  const grandTotal = amountAfterDiscount + finalTax;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const invoice = checkout(
      customerName,
      finalDiscount,
      parsedTaxRate
    );

    if (invoice) {
      setLastGeneratedInvoice(invoice);
      // Reset local inputs
      setCustomerName("");
      setDiscountVal("");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative">
      
      {/* Dual Layout: Medicines lookup on top/left, Cart on bottom/right */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* LEFT COLUMN: Search & Selector */}
        <div className="flex-1 flex flex-col border-r border-slate-100 dark:border-zinc-800/80 overflow-hidden">
          
          <div className="p-4 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-850 shrink-0">
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider mb-2">Pharmacy Catalog</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 dark:text-zinc-500" />
              <input
                id="billing-catalog-search"
                type="text"
                placeholder="Type brand name or scan barcode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs focus:outline-hidden focus:border-emerald-500 text-slate-850 dark:text-zinc-200"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
            {availableMedicines.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-6 text-center text-slate-400 dark:text-zinc-600 mt-8">
                <ShoppingCart className="w-10 h-10 mb-2 text-slate-250 dark:text-zinc-800" />
                <p className="text-xs font-semibold">No stock matching query</p>
                <p className="text-[10px] mt-0.5">Adjust query or restock medicines.</p>
              </div>
            ) : (
              availableMedicines.map(med => {
                const cartQty = cart.find(c => c.medicine.id === med.id)?.quantity || 0;
                const remainingStock = med.quantity - cartQty;

                return (
                  <div
                    key={med.id}
                    onClick={() => {
                      if (remainingStock > 0) addToCart(med);
                    }}
                    className={`p-3 rounded-xl border flex justify-between items-center gap-3 transition-all cursor-pointer ${
                      remainingStock <= 0 
                        ? "bg-slate-50 dark:bg-zinc-900 border-slate-100 dark:border-zinc-900/60 opacity-60" 
                        : "bg-white dark:bg-zinc-900 border-slate-100 dark:border-zinc-800 hover:border-emerald-500/50 hover:shadow-2xs active:scale-[0.99]"
                    }`}
                  >
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs md:text-sm truncate">{med.medicineName}</h4>
                      <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono truncate">{med.genericName}</p>
                      
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] bg-slate-50 dark:bg-zinc-850 px-1.5 py-0.5 rounded-md text-slate-500 dark:text-zinc-400 font-bold">
                          {med.category}
                        </span>
                        <span className="text-[9px] font-mono text-slate-400">
                          {remainingStock} units left
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 text-right flex flex-col items-end gap-1.5">
                      <span className="text-xs md:text-sm font-black text-slate-700 dark:text-zinc-200">
                        {settings.currency}{med.sellingPrice.toFixed(2)}
                      </span>
                      
                      {cartQty > 0 ? (
                        <span className="bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 animate-pulse">
                          <Check className="w-2.5 h-2.5" />
                          <span>In Cart ({cartQty})</span>
                        </span>
                      ) : (
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold hover:underline">
                          Add +
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* RIGHT COLUMN / BOTTOM PANEL: Cart & Billing computations */}
        <div className="w-full md:w-80 flex flex-col bg-slate-50 dark:bg-zinc-950 border-t md:border-t-0 border-slate-150 dark:border-zinc-800/80 overflow-hidden shrink-0">
          
          {/* Cart Header */}
          <div className="p-3.5 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-850 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-zinc-350">
              <ShoppingCart className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-wider">Checkout Cart</span>
            </div>
            {cart.length > 0 && (
              <button
                id="clear-cart-btn"
                onClick={clearCart}
                className="text-[10px] font-bold text-rose-500 hover:underline"
              >
                Clear
              </button>
            )}
          </div>

          {/* Cart Items list */}
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center mt-6">
                <div className="w-12 h-12 bg-slate-100 dark:bg-zinc-900/60 rounded-full flex items-center justify-center text-slate-400 dark:text-zinc-600 mb-2.5">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold text-slate-400 dark:text-zinc-500">Your cart is empty</p>
                <p className="text-[10px] text-slate-300 dark:text-zinc-600 mt-0.5">Select pharmaceutical items on the left panel.</p>
              </div>
            ) : (
              cart.map(item => (
                <div 
                  key={item.medicine.id}
                  className="bg-white dark:bg-zinc-900 p-2.5 rounded-xl border border-slate-100 dark:border-zinc-850/60 flex items-center justify-between gap-3 shadow-3xs"
                >
                  <div className="min-w-0">
                    <h5 className="font-bold text-slate-800 dark:text-slate-200 text-xs truncate">
                      {item.medicine.medicineName}
                    </h5>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {settings.currency}{item.medicine.sellingPrice.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity adjustment buttons */}
                  <div className="shrink-0 flex items-center gap-1.5">
                    <button
                      id={`dec-cart-qty-${item.medicine.id}`}
                      onClick={() => item.quantity > 1 ? updateCartQty(item.medicine.id, item.quantity - 1) : removeFromCart(item.medicine.id)}
                      className="p-1 bg-slate-50 hover:bg-slate-150 dark:bg-zinc-850 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg text-slate-600 dark:text-zinc-400"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-slate-700 dark:text-zinc-300">
                      {item.quantity}
                    </span>
                    <button
                      id={`inc-cart-qty-${item.medicine.id}`}
                      onClick={() => updateCartQty(item.medicine.id, item.quantity + 1)}
                      className="p-1 bg-slate-50 hover:bg-slate-150 dark:bg-zinc-850 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg text-slate-600 dark:text-zinc-400"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout pricing inputs & finalize button */}
          <form onSubmit={handleCheckoutSubmit} className="p-3 bg-white dark:bg-zinc-900 border-t border-slate-150 dark:border-zinc-850 shrink-0 flex flex-col gap-2.5">
            
            {/* Customer Name */}
            <div className="relative">
              <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                id="billing-customer-name"
                type="text"
                placeholder="Customer Name (Optional)"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs focus:outline-hidden text-slate-850 dark:text-zinc-200"
                disabled={cart.length === 0}
              />
            </div>

            {/* Discount and Tax Input parameters */}
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <Percent className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  id="billing-discount"
                  type="number"
                  step="0.01"
                  placeholder={`Discount (${settings.currency})`}
                  value={discountVal}
                  onChange={e => setDiscountVal(e.target.value)}
                  className="w-full pl-8 pr-2 py-1.5 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-[10px] md:text-xs focus:outline-hidden text-slate-850 dark:text-zinc-200"
                  disabled={cart.length === 0}
                />
              </div>

              <div className="relative">
                <Calculator className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  id="billing-tax-rate"
                  type="number"
                  step="0.1"
                  placeholder="Tax (%)"
                  value={taxRateVal}
                  onChange={e => setTaxRateVal(e.target.value)}
                  className="w-full pl-8 pr-2 py-1.5 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-[10px] md:text-xs focus:outline-hidden text-slate-850 dark:text-zinc-200"
                  disabled={cart.length === 0}
                />
              </div>
            </div>

            {/* Math Breakdown table */}
            <div className="bg-slate-50 dark:bg-zinc-950 rounded-xl p-2.5 text-[11px] leading-normal flex flex-col gap-1 text-slate-500 dark:text-zinc-400 border border-slate-100 dark:border-zinc-850/60">
              <div className="flex justify-between"><span>Subtotal:</span><span className="font-semibold">{settings.currency}{subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-rose-500"><span>Discount:</span><span>-{settings.currency}{finalDiscount.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Tax ({parsedTaxRate}%):</span><span>+{settings.currency}{finalTax.toFixed(2)}</span></div>
              <div className="w-full h-[1px] bg-slate-200 dark:bg-zinc-800 my-1"></div>
              <div className="flex justify-between text-xs font-black text-slate-800 dark:text-slate-200">
                <span>Grand Total:</span>
                <span>{settings.currency}{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Pay Button */}
            <button
              id="billing-checkout-btn"
              type="submit"
              disabled={cart.length === 0}
              className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer ${
                cart.length === 0
                  ? "bg-slate-200 text-slate-400 dark:bg-zinc-800 dark:text-zinc-600 shadow-none cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/10 active:scale-95"
              }`}
            >
              <Receipt className="w-4 h-4" />
              <span>Generate Invoice & Checkout</span>
            </button>

          </form>

        </div>

      </div>

      {/* COMPACT PRINTABLE INVOICE RECEIPT MODAL */}
      {lastGeneratedInvoice && (
        <div className="absolute inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-xs p-5 shadow-2xl flex flex-col max-h-[90%] border border-neutral-300">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-2 border-b border-dashed border-neutral-200 shrink-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Invoice Generated</span>
              <button 
                id="close-invoice-modal"
                onClick={() => setLastGeneratedInvoice(null)}
                className="p-1 hover:bg-slate-100 rounded-full text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Receipt Content Area (Scrollable thermal styling) */}
            <div id="printable-area" className="flex-1 overflow-y-auto py-4 font-mono text-[10px] text-zinc-900 flex flex-col items-stretch text-center">
              
              {/* Brand logo details */}
              <div className="mb-3">
                <h3 className="font-sans font-black text-xs uppercase tracking-widest text-slate-800">{settings.pharmacyName}</h3>
                <p className="text-[9px] text-zinc-500 mt-0.5">Licensed Pharmacists & Clinicians</p>
                <p className="text-[8px] text-zinc-400">100 Healthcare Blvd, Floor 1</p>
                <p className="text-[8px] text-zinc-400">Tel: +1 (555) 120-LIFE</p>
              </div>

              {/* Bill Details */}
              <div className="text-left border-b border-dashed border-neutral-200 pb-2 mb-2 flex flex-col gap-0.5 text-zinc-600">
                <div>Invoice: <span className="font-bold text-zinc-900">{lastGeneratedInvoice.invoiceId}</span></div>
                <div>Date: {new Date(lastGeneratedInvoice.date).toLocaleString()}</div>
                <div>Client: {lastGeneratedInvoice.customerName || "RETAIL WALK-IN"}</div>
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
                  {lastGeneratedInvoice.medicines.map(m => (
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
                <div className="flex justify-between"><span>Subtotal:</span><span>{settings.currency}{lastGeneratedInvoice.totalAmount.toFixed(2)}</span></div>
                {lastGeneratedInvoice.discount > 0 && (
                  <div className="flex justify-between text-zinc-500"><span>Discount:</span><span>-{settings.currency}{lastGeneratedInvoice.discount.toFixed(2)}</span></div>
                )}
                <div className="flex justify-between"><span>Tax Charge:</span><span>+{settings.currency}{lastGeneratedInvoice.tax.toFixed(2)}</span></div>
                <div className="border-b border-neutral-100 my-1"></div>
                <div className="flex justify-between font-bold text-xs text-zinc-900">
                  <span>GRAND TOTAL:</span>
                  <span>{settings.currency}{lastGeneratedInvoice.grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Simulated thermal printer barcode & footer */}
              <div className="mt-4 flex flex-col items-center">
                <div className="w-40 h-8 flex items-center justify-center relative overflow-hidden bg-white mb-1">
                  <Barcode className="w-full h-full text-zinc-900 scale-x-125" />
                </div>
                <span className="text-[8px] font-mono tracking-widest text-zinc-400">{lastGeneratedInvoice.invoiceId}</span>
                
                <div className="border-t border-dashed border-neutral-200 w-full mt-4 pt-3">
                  <p className="font-bold uppercase tracking-wider text-[9px] text-emerald-600">THANK YOU FOR YOUR TRUST</p>
                  <p className="text-[8px] text-neutral-400 mt-0.5">Please store medicines in a cool, dry place.</p>
                </div>
              </div>

            </div>

            {/* Modal actions */}
            <div className="flex gap-2.5 mt-3 border-t border-neutral-200 pt-3 shrink-0">
              <button
                id="receipt-close-btn"
                onClick={() => setLastGeneratedInvoice(null)}
                className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-bold text-xs rounded-xl transition-all"
              >
                Close Ticket
              </button>
              <button
                id="receipt-print-btn"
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
