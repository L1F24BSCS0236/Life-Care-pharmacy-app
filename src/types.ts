/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Medicine {
  id: string;
  medicineName: string;
  genericName: string;
  companyName: string;
  category: string;
  batchNumber: string;
  manufactureDate: string;
  expiryDate: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  barcode?: string;
  createdAt: string;
}

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

export interface SaleItem {
  medicineId: string;
  medicineName: string;
  genericName: string;
  sellingPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Sale {
  invoiceId: string;
  medicines: SaleItem[];
  totalAmount: number; // sum of item subtotals before discount/tax
  discount: number; // percentage or fixed amount, let's treat as absolute discount value
  tax: number; // absolute tax value
  grandTotal: number;
  date: string;
  customerName?: string;
}

export interface PharmacyNotification {
  id: string;
  title: string;
  message: string;
  type: "low_stock" | "out_of_stock" | "expiring_soon" | "expired";
  createdAt: string;
  read: boolean;
  medicineId?: string;
}

export interface AppSettings {
  darkMode: boolean;
  currency: string;
  pharmacyName: string;
  taxRate: number; // percentage (e.g., 5 for 5%)
}

export interface SalesReportStats {
  totalRevenue: number;
  totalSales: number;
  totalMedicinesSold: number;
  totalProfit: number;
}
