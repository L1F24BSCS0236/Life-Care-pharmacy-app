import React, { useState } from "react";
import { usePharmacy } from "../context/PharmacyContext";
import { Medicine } from "../types";
import { CATEGORIES, COMPANIES } from "../data/mockData";
import { Plus, Search, Filter, SortAsc, Edit2, Trash2, X, ChevronDown, Check, AlertTriangle, Barcode, Calendar, DollarSign, Package } from "lucide-react";

export const MedicineManagement: React.FC = () => {
  const { medicines, addMedicine, updateMedicine, deleteMedicine, settings, addToCart } = usePharmacy();

  // Search, Filter, Sort States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "price" | "expiry">("name");

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMed, setSelectedMed] = useState<Medicine | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [medToDelete, setMedToDelete] = useState<Medicine | null>(null);

  // Form States (Add/Edit)
  const [medicineName, setMedicineName] = useState("");
  const [genericName, setGenericName] = useState("");
  const [companyName, setCompanyName] = useState(COMPANIES[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [batchNumber, setBatchNumber] = useState("");
  const [manufactureDate, setManufactureDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [barcode, setBarcode] = useState("");

  const resetForm = () => {
    setMedicineName("");
    setGenericName("");
    setCompanyName(COMPANIES[0]);
    setCategory(CATEGORIES[0]);
    setBatchNumber("");
    setManufactureDate("");
    setExpiryDate("");
    setPurchasePrice("");
    setSellingPrice("");
    setQuantity("");
    setBarcode("");
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const handleOpenEdit = (med: Medicine) => {
    setSelectedMed(med);
    setMedicineName(med.medicineName);
    setGenericName(med.genericName);
    setCompanyName(med.companyName);
    setCategory(med.category);
    setBatchNumber(med.batchNumber);
    setManufactureDate(med.manufactureDate);
    setExpiryDate(med.expiryDate);
    setPurchasePrice(med.purchasePrice.toString());
    setSellingPrice(med.sellingPrice.toString());
    setQuantity(med.quantity.toString());
    setBarcode(med.barcode || "");
    setShowEditModal(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicineName || !genericName || !batchNumber || !manufactureDate || !expiryDate || !purchasePrice || !sellingPrice || !quantity) {
      alert("Please fill all required fields");
      return;
    }

    addMedicine({
      medicineName,
      genericName,
      companyName,
      category,
      batchNumber,
      manufactureDate,
      expiryDate,
      purchasePrice: parseFloat(purchasePrice) || 0,
      sellingPrice: parseFloat(sellingPrice) || 0,
      quantity: parseInt(quantity, 10) || 0,
      barcode: barcode.trim() || undefined
    });

    setShowAddModal(false);
    resetForm();
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMed) return;

    updateMedicine(selectedMed.id, {
      medicineName,
      genericName,
      companyName,
      category,
      batchNumber,
      manufactureDate,
      expiryDate,
      purchasePrice: parseFloat(purchasePrice) || 0,
      sellingPrice: parseFloat(sellingPrice) || 0,
      quantity: parseInt(quantity, 10) || 0,
      barcode: barcode.trim() || undefined
    });

    setShowEditModal(false);
    setSelectedMed(null);
    resetForm();
  };

  const handleOpenDelete = (med: Medicine) => {
    setMedToDelete(med);
    setShowDeleteConfirm(true);
  };

  const handleDeleteSubmit = () => {
    if (medToDelete) {
      deleteMedicine(medToDelete.id);
      setShowDeleteConfirm(false);
      setMedToDelete(null);
    }
  };

  // Filter & Sort Logic
  const filteredMedicines = medicines.filter(med => {
    const matchesSearch = 
      med.medicineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (med.barcode && med.barcode.includes(searchQuery)) ||
      med.companyName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "" || med.category === selectedCategory;
    const matchesCompany = selectedCompany === "" || med.companyName === selectedCompany;

    return matchesSearch && matchesCategory && matchesCompany;
  }).sort((a, b) => {
    if (sortBy === "name") {
      return a.medicineName.localeCompare(b.medicineName);
    }
    if (sortBy === "price") {
      return b.sellingPrice - a.sellingPrice;
    }
    if (sortBy === "expiry") {
      return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
    }
    return 0;
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      
      {/* Header and Add Action */}
      <div className="p-4 md:p-6 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Medicines Directory</h2>
          <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">Manage pharmaceuticals and retail medicines</p>
        </div>
        
        <button
          id="open-add-medicine-modal"
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/10 active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New</span>
        </button>
      </div>

      {/* Advanced Filters Desk */}
      <div className="p-4 bg-slate-50 dark:bg-zinc-900/30 border-b border-slate-100 dark:border-zinc-800/80 shrink-0 flex flex-col gap-3">
        
        {/* Fast Search input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 dark:text-zinc-500" />
          <input
            id="medicine-search"
            type="text"
            placeholder="Search brand, generic formula, company or barcode..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs text-slate-800 dark:text-zinc-200 focus:outline-hidden focus:border-emerald-500"
          />
        </div>

        {/* Filter Rows */}
        <div className="grid grid-cols-3 gap-2">
          {/* Category Filter */}
          <div className="relative">
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-2 pr-7 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-[10px] md:text-xs text-slate-600 dark:text-zinc-400 focus:outline-hidden focus:border-emerald-500 appearance-none font-medium truncate"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>

          {/* Company Filter */}
          <div className="relative">
            <select
              id="company-filter"
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full pl-2 pr-7 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-[10px] md:text-xs text-slate-600 dark:text-zinc-400 focus:outline-hidden focus:border-emerald-500 appearance-none font-medium truncate"
            >
              <option value="">All Companies</option>
              {COMPANIES.map(comp => (
                <option key={comp} value={comp}>{comp}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>

          {/* Sorter */}
          <div className="relative">
            <select
              id="sorting-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full pl-2 pr-7 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-[10px] md:text-xs text-slate-600 dark:text-zinc-400 focus:outline-hidden focus:border-emerald-500 appearance-none font-medium"
            >
              <option value="name">Sort: A-Z</option>
              <option value="price">Sort: Price</option>
              <option value="expiry">Sort: Expiry</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

      </div>

      {/* Directory Medicines List */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {filteredMedicines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <Package className="w-12 h-12 text-slate-300 dark:text-zinc-700 mb-2 animate-bounce" />
            <p className="text-xs font-semibold text-slate-400 dark:text-zinc-500">No matching medicines found</p>
            <p className="text-[11px] text-slate-300 dark:text-zinc-600 mt-1">Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          filteredMedicines.map(med => {
            const isLowStock = med.quantity > 0 && med.quantity < 10;
            const isOutOfStock = med.quantity === 0;
            const isExpired = new Date(med.expiryDate) <= new Date();

            return (
              <div
                key={med.id}
                className="bg-white dark:bg-zinc-900 p-3.5 rounded-xl border border-slate-100 dark:border-zinc-800/60 shadow-2xs hover:border-slate-200 dark:hover:border-zinc-850 transition-all flex flex-col gap-3"
              >
                {/* Brand & Category row */}
                <div className="flex justify-between items-start gap-4">
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 text-xs md:text-sm truncate">
                      {med.medicineName}
                    </h3>
                    <p className="text-[10px] md:text-xs text-slate-400 dark:text-zinc-500 truncate font-mono mt-0.5">
                      {med.genericName}
                    </p>
                  </div>

                  <span className="text-[9px] bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-850 px-2 py-0.5 rounded-md font-bold text-slate-500 dark:text-zinc-400 shrink-0">
                    {med.category}
                  </span>
                </div>

                {/* Meta details badge row */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Stock status badge */}
                  {isOutOfStock && (
                    <span className="bg-rose-50 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900 text-rose-500 text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                      OUT OF STOCK
                    </span>
                  )}
                  {isLowStock && (
                    <span className="bg-amber-50 border border-amber-100 dark:bg-amber-950/20 dark:border-amber-900 text-amber-500 text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                      LOW STOCK: {med.quantity}
                    </span>
                  )}
                  {!isOutOfStock && !isLowStock && (
                    <span className="bg-emerald-50 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                      STOCK: {med.quantity} qty
                    </span>
                  )}

                  {/* Expiry badge */}
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-sm border ${
                    isExpired 
                      ? "bg-rose-50 dark:bg-rose-950/20 border-rose-150 dark:border-rose-900 text-rose-500" 
                      : "bg-slate-50 dark:bg-zinc-850 border-slate-100 dark:border-zinc-800 text-slate-500 dark:text-zinc-400"
                  }`}>
                    EXP: {med.expiryDate} {isExpired && "(EXPIRED)"}
                  </span>
                </div>

                {/* Price, Batch, and Buttons Footer */}
                <div className="border-t border-slate-50 dark:border-zinc-850/60 pt-3 flex items-center justify-between gap-4">
                  <div className="text-left font-sans">
                    <p className="text-[9px] text-slate-400 dark:text-zinc-500">Retail Selling Price</p>
                    <p className="text-xs md:text-sm font-black text-slate-700 dark:text-zinc-200">
                      {settings.currency}{med.sellingPrice.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Add directly to cart if stock > 0 */}
                    {med.quantity > 0 && (
                      <button
                        id={`add-to-cart-direct-${med.id}`}
                        onClick={() => addToCart(med)}
                        className="bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all"
                      >
                        Sell
                      </button>
                    )}

                    <button
                      id={`edit-medicine-${med.id}`}
                      onClick={() => handleOpenEdit(med)}
                      className="p-1.5 text-slate-400 hover:text-slate-600 dark:text-zinc-500 dark:hover:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-850 rounded-lg"
                      title="Edit details"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      id={`delete-medicine-${med.id}`}
                      onClick={() => handleOpenDelete(med)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 dark:text-zinc-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg"
                      title="Delete medicine"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* ADD MEDICINE MODAL */}
      {showAddModal && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-sm max-h-[90%] flex flex-col shadow-2xl border border-slate-100 dark:border-zinc-800">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-zinc-850 flex items-center justify-between shrink-0">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Add New Medicine</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Form Body */}
            <form onSubmit={handleAddSubmit} className="flex-1 overflow-y-auto p-5 flex flex-col gap-3.5">
              
              {/* Medicine Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Medicine Name *</label>
                <input
                  id="add-med-name"
                  type="text"
                  placeholder="e.g. Lipitor 10mg"
                  value={medicineName}
                  onChange={e => setMedicineName(e.target.value)}
                  className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-850 dark:text-zinc-200"
                  required
                />
              </div>

              {/* Generic Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Generic Formula *</label>
                <input
                  id="add-med-generic"
                  type="text"
                  placeholder="e.g. Atorvastatin Calcium"
                  value={genericName}
                  onChange={e => setGenericName(e.target.value)}
                  className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-850 dark:text-zinc-200"
                  required
                />
              </div>

              {/* Category & Company Grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Category</label>
                  <select
                    id="add-med-category"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Manufacturer</label>
                  <select
                    id="add-med-company"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                  >
                    {COMPANIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Batch Number & Barcode */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Batch Number *</label>
                  <input
                    id="add-med-batch"
                    type="text"
                    placeholder="LIP-998"
                    value={batchNumber}
                    onChange={e => setBatchNumber(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Barcode (Optional)</label>
                  <input
                    id="add-med-barcode"
                    type="text"
                    placeholder="501234..."
                    value={barcode}
                    onChange={e => setBarcode(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                  />
                </div>
              </div>

              {/* Mfg Date & Expiry Date */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Mfg Date *</label>
                  <input
                    id="add-med-mfg"
                    type="date"
                    value={manufactureDate}
                    onChange={e => setManufactureDate(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Expiry Date *</label>
                  <input
                    id="add-med-exp"
                    type="date"
                    value={expiryDate}
                    onChange={e => setExpiryDate(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
              </div>

              {/* Purchase, Selling & Quantity */}
              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">Buy Price *</label>
                  <input
                    id="add-med-buy"
                    type="number"
                    step="0.01"
                    placeholder="4.50"
                    value={purchasePrice}
                    onChange={e => setPurchasePrice(e.target.value)}
                    className="px-2 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">Sell Price *</label>
                  <input
                    id="add-med-sell"
                    type="number"
                    step="0.01"
                    placeholder="8.00"
                    value={sellingPrice}
                    onChange={e => setSellingPrice(e.target.value)}
                    className="px-2 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">Quantity *</label>
                  <input
                    id="add-med-qty"
                    type="number"
                    placeholder="100"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    className="px-2 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
              </div>

              {/* Modal Footer actions */}
              <div className="flex gap-2.5 justify-end pt-3 mt-2 border-t border-slate-50 dark:border-zinc-850">
                <button
                  id="cancel-add-med-btn"
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  id="save-add-med-btn"
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl hover:bg-emerald-500 transition-colors shadow-sm"
                >
                  Save Catalog
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* EDIT MEDICINE MODAL */}
      {showEditModal && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-sm max-h-[90%] flex flex-col shadow-2xl border border-slate-100 dark:border-zinc-800">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-zinc-850 flex items-center justify-between shrink-0">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Update Medicine</h3>
              <button onClick={() => setShowEditModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Form Body */}
            <form onSubmit={handleEditSubmit} className="flex-1 overflow-y-auto p-5 flex flex-col gap-3.5">
              
              {/* Medicine Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Medicine Name *</label>
                <input
                  id="edit-med-name"
                  type="text"
                  placeholder="e.g. Lipitor 10mg"
                  value={medicineName}
                  onChange={e => setMedicineName(e.target.value)}
                  className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-850 dark:text-zinc-200"
                  required
                />
              </div>

              {/* Generic Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Generic Formula *</label>
                <input
                  id="edit-med-generic"
                  type="text"
                  placeholder="e.g. Atorvastatin"
                  value={genericName}
                  onChange={e => setGenericName(e.target.value)}
                  className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-850 dark:text-zinc-200"
                  required
                />
              </div>

              {/* Category & Company Grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Category</label>
                  <select
                    id="edit-med-category"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Manufacturer</label>
                  <select
                    id="edit-med-company"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                  >
                    {COMPANIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Batch Number & Barcode */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Batch Number *</label>
                  <input
                    id="edit-med-batch"
                    type="text"
                    value={batchNumber}
                    onChange={e => setBatchNumber(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Barcode</label>
                  <input
                    id="edit-med-barcode"
                    type="text"
                    value={barcode}
                    onChange={e => setBarcode(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                  />
                </div>
              </div>

              {/* Mfg Date & Expiry Date */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Mfg Date *</label>
                  <input
                    id="edit-med-mfg"
                    type="date"
                    value={manufactureDate}
                    onChange={e => setManufactureDate(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">Expiry Date *</label>
                  <input
                    id="edit-med-exp"
                    type="date"
                    value={expiryDate}
                    onChange={e => setExpiryDate(e.target.value)}
                    className="px-3 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
              </div>

              {/* Purchase, Selling & Quantity */}
              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">Buy Price *</label>
                  <input
                    id="edit-med-buy"
                    type="number"
                    step="0.01"
                    value={purchasePrice}
                    onChange={e => setPurchasePrice(e.target.value)}
                    className="px-2 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">Sell Price *</label>
                  <input
                    id="edit-med-sell"
                    type="number"
                    step="0.01"
                    value={sellingPrice}
                    onChange={e => setSellingPrice(e.target.value)}
                    className="px-2 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">Quantity *</label>
                  <input
                    id="edit-med-qty"
                    type="number"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    className="px-2 py-2 bg-slate-50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-zinc-200"
                    required
                  />
                </div>
              </div>

              {/* Modal Footer actions */}
              <div className="flex gap-2.5 justify-end pt-3 mt-2 border-t border-slate-50 dark:border-zinc-850">
                <button
                  id="cancel-edit-med-btn"
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  id="save-edit-med-btn"
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl hover:bg-emerald-500 transition-colors shadow-sm"
                >
                  Update Catalog
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE DIALOG */}
      {showDeleteConfirm && medToDelete && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-xs p-5 shadow-2xl border border-slate-100 dark:border-zinc-800 text-center">
            <div className="w-11 h-11 bg-rose-50 dark:bg-rose-950/30 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1">
              Delete Medicine Catalog?
            </h4>
            
            <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mb-4">
              Are you sure you want to completely remove <strong>{medToDelete.medicineName}</strong> from LifeCare Pharmacy databases? This cannot be undone.
            </p>

            <div className="flex gap-2 justify-center">
              <button
                id="cancel-delete-med-btn"
                onClick={() => setShowDeleteConfirm(false)}
                className="px-3.5 py-1.5 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 text-xs font-semibold rounded-lg hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                id="confirm-delete-med-btn"
                onClick={handleDeleteSubmit}
                className="px-3.5 py-1.5 bg-rose-600 text-white text-xs font-semibold rounded-lg hover:bg-rose-500 shadow-sm"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
