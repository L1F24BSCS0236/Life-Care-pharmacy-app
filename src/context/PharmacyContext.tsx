import React, { createContext, useContext, useState, useEffect } from "react";
import { Medicine, Sale, PharmacyNotification, AppSettings, CartItem, SaleItem } from "../types";
import { INITIAL_MEDICINES, INITIAL_SALES, INITIAL_NOTIFICATIONS } from "../data/mockData";

interface PharmacyContextType {
  medicines: Medicine[];
  sales: Sale[];
  notifications: PharmacyNotification[];
  settings: AppSettings;
  currentUser: string | null; // email of logged in admin
  currentTab: string;
  viewMode: "mobile" | "desktop";
  cart: CartItem[];
  setTab: (tab: string) => void;
  setViewMode: (mode: "mobile" | "desktop") => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  forgotPassword: (email: string) => string;
  addMedicine: (medicine: Omit<Medicine, "id" | "createdAt">) => void;
  updateMedicine: (id: string, updated: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void;
  addToCart: (medicine: Medicine) => void;
  updateCartQty: (medicineId: string, quantity: number) => void;
  removeFromCart: (medicineId: string) => void;
  clearCart: () => void;
  checkout: (customerName: string, discount: number, taxRate: number) => Sale | null;
  addNotification: (title: string, message: string, type: PharmacyNotification["type"], medicineId?: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  toggleDarkMode: () => void;
  changePassword: (old: string, newP: string) => boolean;
  backupData: () => void;
  restoreData: (jsonString: string) => boolean;
  resetAllData: () => void;
}

const PharmacyContext = createContext<PharmacyContextType | undefined>(undefined);

export const PharmacyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persistence using localStorage
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    const saved = localStorage.getItem("lifecare_medicines");
    return saved ? JSON.parse(saved) : INITIAL_MEDICINES;
  });

  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem("lifecare_sales");
    return saved ? JSON.parse(saved) : INITIAL_SALES;
  });

  const [notifications, setNotifications] = useState<PharmacyNotification[]>(() => {
    const saved = localStorage.getItem("lifecare_notifications");
    const rawNotifs: PharmacyNotification[] = saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    const seenIds = new Set<string>();
    return rawNotifs.map((n, idx) => {
      let uniqueId = n.id;
      if (seenIds.has(uniqueId)) {
        uniqueId = `${uniqueId}-${idx}-${Math.floor(Math.random() * 1000)}`;
      }
      seenIds.add(uniqueId);
      return { ...n, id: uniqueId };
    });
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem("lifecare_settings");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.currency === "$") {
        parsed.currency = "Rs.";
        localStorage.setItem("lifecare_settings", JSON.stringify(parsed));
      }
      return parsed;
    }
    return {
      darkMode: false,
      currency: "Rs.",
      pharmacyName: "LifeCare Pharmacy",
      taxRate: 5 // 5% default
    };
  });

  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem("lifecare_user");
  });

  const [currentTab, setCurrentTab] = useState<string>("dashboard");
  const [viewMode, setViewModeState] = useState<"mobile" | "desktop">(() => {
    const saved = localStorage.getItem("lifecare_viewmode");
    return (saved as "mobile" | "desktop") || "mobile";
  });

  // Cart state for the active billing system
  const [cart, setCart] = useState<CartItem[]>([]);

  // Password for simulating auth
  const [password, setPassword] = useState<string>(() => {
    return localStorage.getItem("lifecare_admin_password") || "admin123";
  });

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem("lifecare_medicines", JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem("lifecare_sales", JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem("lifecare_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("lifecare_settings", JSON.stringify(settings));
    // Apply dark mode class to document element
    if (settings.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [settings]);

  // Periodic stock & expiry verification to trigger dynamic notifications
  useEffect(() => {
    const checkStockAndExpiries = () => {
      const today = new Date();
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(today.getDate() + 30);

      medicines.forEach(med => {
        // Low Stock check (< 10 units, but > 0)
        if (med.quantity > 0 && med.quantity < 10) {
          const exists = notifications.some(
            n => n.medicineId === med.id && n.type === "low_stock" && !n.read
          );
          if (!exists) {
            addNotification(
              "Low Stock Alert",
              `${med.medicineName} has only ${med.quantity} units remaining in inventory!`,
              "low_stock",
              med.id
            );
          }
        }

        // Out of stock check
        if (med.quantity === 0) {
          const exists = notifications.some(
            n => n.medicineId === med.id && n.type === "out_of_stock" && !n.read
          );
          if (!exists) {
            addNotification(
              "Out of Stock",
              `${med.medicineName} is completely out of stock. Please order fresh batches!`,
              "out_of_stock",
              med.id
            );
          }
        }

        // Expiry check
        const expDate = new Date(med.expiryDate);
        if (expDate <= today) {
          const exists = notifications.some(
            n => n.medicineId === med.id && n.type === "expired" && !n.read
          );
          if (!exists) {
            addNotification(
              "Expired Medicine Warning",
              `${med.medicineName} (Batch ${med.batchNumber}) expired on ${med.expiryDate} and must be removed from shelves!`,
              "expired",
              med.id
            );
          }
        } else if (expDate <= thirtyDaysFromNow) {
          const exists = notifications.some(
            n => n.medicineId === med.id && n.type === "expiring_soon" && !n.read
          );
          if (!exists) {
            const diffTime = Math.abs(expDate.getTime() - today.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            addNotification(
              "Expiring Soon Alert",
              `${med.medicineName} expires in ${diffDays} days (${med.expiryDate})!`,
              "expiring_soon",
              med.id
            );
          }
        }
      });
    };

    // Run check
    const timeoutId = setTimeout(checkStockAndExpiries, 2000);
    return () => clearTimeout(timeoutId);
  }, [medicines]);

  const setTab = (tab: string) => {
    setCurrentTab(tab);
  };

  const setViewMode = (mode: "mobile" | "desktop") => {
    setViewModeState(mode);
    localStorage.setItem("lifecare_viewmode", mode);
  };

  const login = (email: string, pass: string): boolean => {
    // Admin login simulation
    if ((email.trim().toLowerCase() === "admin@lifecare.com" || email.trim().toLowerCase() === "maarijiqbal40@gmail.com") && pass === password) {
      setCurrentUser(email);
      localStorage.setItem("lifecare_user", email);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("lifecare_user");
    setCart([]);
    setCurrentTab("dashboard");
  };

  const forgotPassword = (email: string): string => {
    if (email.trim().toLowerCase() === "admin@lifecare.com" || email.trim().toLowerCase() === "maarijiqbal40@gmail.com") {
      return `Reset link sent successfully to ${email}. (Your current password is: ${password})`;
    }
    return "Email address not recognized in our pharmacy records.";
  };

  const addMedicine = (medicine: Omit<Medicine, "id" | "createdAt">) => {
    const newMedicine: Medicine = {
      ...medicine,
      id: `med-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setMedicines(prev => [newMedicine, ...prev]);
    addNotification(
      "Medicine Added",
      `${newMedicine.medicineName} was added to the inventory catalog.`,
      "low_stock", // generic info
      newMedicine.id
    );
  };

  const updateMedicine = (id: string, updated: Partial<Medicine>) => {
    setMedicines(prev =>
      prev.map(med => (med.id === id ? { ...med, ...updated } : med))
    );
  };

  const deleteMedicine = (id: string) => {
    const medicineToDelete = medicines.find(m => m.id === id);
    setMedicines(prev => prev.filter(med => med.id !== id));
    if (medicineToDelete) {
      addNotification(
        "Medicine Catalog Removed",
        `${medicineToDelete.medicineName} has been deleted from the database.`,
        "out_of_stock"
      );
    }
    // Remove from cart if it's there
    setCart(prev => prev.filter(item => item.medicine.id !== id));
  };

  const addToCart = (medicine: Medicine) => {
    if (medicine.quantity <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.medicine.id === medicine.id);
      if (existing) {
        const newQty = Math.min(existing.quantity + 1, medicine.quantity);
        return prev.map(item =>
          item.medicine.id === medicine.id ? { ...item, quantity: newQty } : item
        );
      } else {
        return [...prev, { medicine, quantity: 1 }];
      }
    });
  };

  const updateCartQty = (medicineId: string, quantity: number) => {
    const med = medicines.find(m => m.id === medicineId);
    if (!med) return;
    const maxQty = med.quantity;
    const targetQty = Math.max(1, Math.min(quantity, maxQty));

    setCart(prev =>
      prev.map(item =>
        item.medicine.id === medicineId ? { ...item, quantity: targetQty } : item
      )
    );
  };

  const removeFromCart = (medicineId: string) => {
    setCart(prev => prev.filter(item => item.medicine.id !== medicineId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkout = (customerName: string, discount: number, taxRate: number): Sale | null => {
    if (cart.length === 0) return null;

    // 1. Calculate subtotals
    const saleItems: SaleItem[] = cart.map(item => ({
      medicineId: item.medicine.id,
      medicineName: item.medicine.medicineName,
      genericName: item.medicine.genericName,
      sellingPrice: item.medicine.sellingPrice,
      quantity: item.quantity,
      subtotal: Number((item.medicine.sellingPrice * item.quantity).toFixed(2))
    }));

    const totalAmount = Number(saleItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
    const calculatedDiscount = Math.min(discount, totalAmount);
    const amountAfterDiscount = totalAmount - calculatedDiscount;
    const calculatedTax = Number((amountAfterDiscount * (taxRate / 100)).toFixed(2));
    const grandTotal = Number((amountAfterDiscount + calculatedTax).toFixed(2));

    const invoiceId = `INV-${Math.floor(10000 + Math.random() * 90000)}`;

    const newSale: Sale = {
      invoiceId,
      medicines: saleItems,
      totalAmount,
      discount: calculatedDiscount,
      tax: calculatedTax,
      grandTotal,
      date: new Date().toISOString(),
      customerName: customerName.trim() || undefined
    };

    // 2. Decrement medicine stock sizes
    setMedicines(prevMedicines =>
      prevMedicines.map(med => {
        const cartItem = cart.find(c => c.medicine.id === med.id);
        if (cartItem) {
          return {
            ...med,
            quantity: Math.max(0, med.quantity - cartItem.quantity)
          };
        }
        return med;
      })
    );

    // 3. Save Sale
    setSales(prev => [newSale, ...prev]);

    // 4. Trigger Success Notification
    addNotification(
      "Invoice Generated",
      `Successfully created checkout bill ${invoiceId} for ${settings.currency}${grandTotal}.`,
      "low_stock"
    );

    // 5. Clear cart
    setCart([]);

    return newSale;
  };

  const addNotification = (
    title: string,
    message: string,
    type: PharmacyNotification["type"],
    medicineId?: string
  ) => {
    const randomSuffix = Math.floor(Math.random() * 1000000);
    const newNotif: PharmacyNotification = {
      id: `not-${Date.now()}-${randomSuffix}`,
      title,
      message,
      type,
      createdAt: new Date().toISOString(),
      read: false,
      medicineId
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleDarkMode = () => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const changePassword = (old: string, newP: string): boolean => {
    if (old === password) {
      setPassword(newP);
      localStorage.setItem("lifecare_admin_password", newP);
      addNotification("Security Updated", "Admin password was changed successfully.", "low_stock");
      return true;
    }
    return false;
  };

  const backupData = () => {
    const dataToBackup = {
      medicines,
      sales,
      notifications,
      settings,
      password,
      backedUpAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(dataToBackup, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `lifecare_backup_${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addNotification("System Backup", "Database backup file downloaded successfully.", "low_stock");
  };

  const restoreData = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.medicines && Array.isArray(parsed.medicines)) {
        setMedicines(parsed.medicines);
      }
      if (parsed.sales && Array.isArray(parsed.sales)) {
        setSales(parsed.sales);
      }
      if (parsed.notifications && Array.isArray(parsed.notifications)) {
        setNotifications(parsed.notifications);
      }
      if (parsed.settings) {
        setSettings(parsed.settings);
      }
      if (parsed.password) {
        setPassword(parsed.password);
        localStorage.setItem("lifecare_admin_password", parsed.password);
      }
      addNotification("System Restored", "Data restore completed successfully.", "low_stock");
      return true;
    } catch (e) {
      console.error("Restore failed:", e);
      return false;
    }
  };

  const resetAllData = () => {
    setMedicines(INITIAL_MEDICINES);
    setSales(INITIAL_SALES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSettings({
      darkMode: false,
      currency: "Rs.",
      pharmacyName: "LifeCare Pharmacy",
      taxRate: 5
    });
    setPassword("admin123");
    localStorage.removeItem("lifecare_admin_password");
    setCart([]);
    addNotification("System Reset", "Database reset to factory default demonstration records.", "out_of_stock");
  };

  return (
    <PharmacyContext.Provider
      value={{
        medicines,
        sales,
        notifications,
        settings,
        currentUser,
        currentTab,
        viewMode,
        cart,
        setTab,
        setViewMode,
        login,
        logout,
        forgotPassword,
        addMedicine,
        updateMedicine,
        deleteMedicine,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        checkout,
        addNotification,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        toggleDarkMode,
        changePassword,
        backupData,
        restoreData,
        resetAllData
      }}
    >
      {children}
    </PharmacyContext.Provider>
  );
};

export const usePharmacy = () => {
  const context = useContext(PharmacyContext);
  if (context === undefined) {
    throw new Error("usePharmacy must be used within a PharmacyProvider");
  }
  return context;
};
