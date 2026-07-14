import { Medicine, Sale, PharmacyNotification } from "../types";

export const CATEGORIES = [
  "Tablet",
  "Capsule",
  "Syrup",
  "Injection",
  "Ointment",
  "Inhaler",
  "Drops",
  "Suppository"
];

export const COMPANIES = [
  "Pfizer Inc.",
  "GSK (GlaxoSmithKline)",
  "Novartis",
  "AstraZeneca",
  "Roche",
  "Sanofi",
  "Johnson & Johnson",
  "Merck & Co."
];

export const INITIAL_MEDICINES: Medicine[] = [
  {
    id: "med-1",
    medicineName: "Amoxicillin 500mg",
    genericName: "Amoxicillin Trihydrate",
    companyName: "GSK (GlaxoSmithKline)",
    category: "Capsule",
    batchNumber: "AMX-88210",
    manufactureDate: "2025-06-15",
    expiryDate: "2027-06-15",
    purchasePrice: 4.50,
    sellingPrice: 8.00,
    quantity: 120,
    barcode: "5012345678901",
    createdAt: "2025-06-20T10:00:00Z"
  },
  {
    id: "med-2",
    medicineName: "Lipitor 10mg",
    genericName: "Atorvastatin Calcium",
    companyName: "Pfizer Inc.",
    category: "Tablet",
    batchNumber: "LIP-34201",
    manufactureDate: "2024-10-01",
    expiryDate: "2026-10-01",
    purchasePrice: 12.00,
    sellingPrice: 20.00,
    quantity: 8, // Low stock warning (< 10)
    barcode: "5012345678902",
    createdAt: "2024-10-15T09:30:00Z"
  },
  {
    id: "med-3",
    medicineName: "Ventolin Evohaler",
    genericName: "Salbutamol Sulfate",
    companyName: "GSK (GlaxoSmithKline)",
    category: "Inhaler",
    batchNumber: "VEN-77014",
    manufactureDate: "2025-02-10",
    expiryDate: "2026-08-05", // Expiring soon (under 30 days from July 14, 2026)
    purchasePrice: 6.20,
    sellingPrice: 11.50,
    quantity: 45,
    barcode: "5012345678903",
    createdAt: "2025-02-15T14:15:00Z"
  },
  {
    id: "med-4",
    medicineName: "Panadol Joint 665mg",
    genericName: "Paracetamol",
    companyName: "GSK (GlaxoSmithKline)",
    category: "Tablet",
    batchNumber: "PAN-99214",
    manufactureDate: "2023-05-20",
    expiryDate: "2026-05-20", // Expired
    purchasePrice: 2.00,
    sellingPrice: 4.50,
    quantity: 35,
    barcode: "5012345678904",
    createdAt: "2023-06-01T08:00:00Z"
  },
  {
    id: "med-5",
    medicineName: "Humalog KwikPen 100 U/mL",
    genericName: "Insulin Lispro",
    companyName: "Merck & Co.",
    category: "Injection",
    batchNumber: "HUM-22019",
    manufactureDate: "2025-09-01",
    expiryDate: "2027-09-01",
    purchasePrice: 25.00,
    sellingPrice: 42.00,
    quantity: 0, // Out of Stock
    barcode: "5012345678905",
    createdAt: "2025-09-10T11:45:00Z"
  },
  {
    id: "med-6",
    medicineName: "Gaviscon Double Action",
    genericName: "Sodium Alginate + Calcium Carbonate",
    companyName: "AstraZeneca",
    category: "Syrup",
    batchNumber: "GAV-10552",
    manufactureDate: "2025-04-05",
    expiryDate: "2027-04-05",
    purchasePrice: 3.50,
    sellingPrice: 7.20,
    quantity: 60,
    barcode: "5012345678906",
    createdAt: "2025-04-10T16:20:00Z"
  },
  {
    id: "med-7",
    medicineName: "Voltaren Emulgel 1%",
    genericName: "Diclofenac Diethylamine",
    companyName: "Novartis",
    category: "Ointment",
    batchNumber: "VOL-65123",
    manufactureDate: "2025-01-20",
    expiryDate: "2026-07-28", // Expiring very soon (14 days left!)
    purchasePrice: 5.10,
    sellingPrice: 9.90,
    quantity: 15,
    barcode: "5012345678907",
    createdAt: "2025-01-25T13:00:00Z"
  },
  {
    id: "med-8",
    medicineName: "Cravit Ophthalmic Drops",
    genericName: "Levofloxacin Hydrate",
    companyName: "Sanofi",
    category: "Drops",
    batchNumber: "CRA-55104",
    manufactureDate: "2024-03-12",
    expiryDate: "2026-03-12", // Expired
    purchasePrice: 8.50,
    sellingPrice: 15.00,
    quantity: 12,
    barcode: "5012345678908",
    createdAt: "2024-03-20T10:30:00Z"
  }
];

export const INITIAL_SALES: Sale[] = [
  {
    invoiceId: "INV-10024",
    medicines: [
      {
        medicineId: "med-1",
        medicineName: "Amoxicillin 500mg",
        genericName: "Amoxicillin Trihydrate",
        sellingPrice: 8.00,
        quantity: 3,
        subtotal: 24.00
      },
      {
        medicineId: "med-6",
        medicineName: "Gaviscon Double Action",
        genericName: "Sodium Alginate + Calcium Carbonate",
        sellingPrice: 7.20,
        quantity: 2,
        subtotal: 14.40
      }
    ],
    totalAmount: 38.40,
    discount: 3.40,
    tax: 1.75,
    grandTotal: 36.75,
    date: "2026-07-13T14:35:00Z",
    customerName: "Alice Smith"
  },
  {
    invoiceId: "INV-10023",
    medicines: [
      {
        medicineId: "med-2",
        medicineName: "Lipitor 10mg",
        genericName: "Atorvastatin Calcium",
        sellingPrice: 20.00,
        quantity: 2,
        subtotal: 40.00
      }
    ],
    totalAmount: 40.00,
    discount: 0.00,
    tax: 2.00,
    grandTotal: 42.00,
    date: "2026-07-13T09:15:00Z",
    customerName: "Bob Johnson"
  },
  {
    invoiceId: "INV-10022",
    medicines: [
      {
        medicineId: "med-7",
        medicineName: "Voltaren Emulgel 1%",
        genericName: "Diclofenac Diethylamine",
        sellingPrice: 9.90,
        quantity: 1,
        subtotal: 9.90
      },
      {
        medicineId: "med-1",
        medicineName: "Amoxicillin 500mg",
        genericName: "Amoxicillin Trihydrate",
        sellingPrice: 8.00,
        quantity: 1,
        subtotal: 8.00
      }
    ],
    totalAmount: 17.90,
    discount: 1.90,
    tax: 0.80,
    grandTotal: 16.80,
    date: "2026-07-12T16:45:00Z",
    customerName: "Emma Davis"
  },
  {
    invoiceId: "INV-10021",
    medicines: [
      {
        medicineId: "med-3",
        medicineName: "Ventolin Evohaler",
        genericName: "Salbutamol Sulfate",
        sellingPrice: 11.50,
        quantity: 4,
        subtotal: 46.00
      }
    ],
    totalAmount: 46.00,
    discount: 5.00,
    tax: 2.05,
    grandTotal: 43.05,
    date: "2026-07-10T11:20:00Z",
    customerName: "David Wilson"
  },
  {
    invoiceId: "INV-10020",
    medicines: [
      {
        medicineId: "med-1",
        medicineName: "Amoxicillin 500mg",
        genericName: "Amoxicillin Trihydrate",
        sellingPrice: 8.00,
        quantity: 5,
        subtotal: 40.00
      },
      {
        medicineId: "med-6",
        medicineName: "Gaviscon Double Action",
        genericName: "Sodium Alginate + Calcium Carbonate",
        sellingPrice: 7.20,
        quantity: 3,
        subtotal: 21.60
      }
    ],
    totalAmount: 61.60,
    discount: 6.60,
    tax: 2.75,
    grandTotal: 57.75,
    date: "2026-06-25T15:10:00Z",
    customerName: "Sarah Connor"
  },
  {
    invoiceId: "INV-10019",
    medicines: [
      {
        medicineId: "med-2",
        medicineName: "Lipitor 10mg",
        genericName: "Atorvastatin Calcium",
        sellingPrice: 20.00,
        quantity: 5,
        subtotal: 100.00
      }
    ],
    totalAmount: 100.00,
    discount: 10.00,
    tax: 4.50,
    grandTotal: 94.50,
    date: "2026-06-15T12:00:00Z",
    customerName: "John Doe"
  }
];

export const INITIAL_NOTIFICATIONS: PharmacyNotification[] = [
  {
    id: "not-1",
    title: "Out of Stock Warning",
    message: "Humalog KwikPen 100 U/mL is completely out of stock!",
    type: "out_of_stock",
    createdAt: "2026-07-14T01:00:00Z",
    read: false,
    medicineId: "med-5"
  },
  {
    id: "not-2",
    title: "Low Stock Alert",
    message: "Lipitor 10mg has only 8 units left in stock.",
    type: "low_stock",
    createdAt: "2026-07-13T18:30:00Z",
    read: false,
    medicineId: "med-2"
  },
  {
    id: "not-3",
    title: "Expiring Soon",
    message: "Voltaren Emulgel 1% is expiring within 14 days (2026-07-28)!",
    type: "expiring_soon",
    createdAt: "2026-07-13T08:00:00Z",
    read: false,
    medicineId: "med-7"
  },
  {
    id: "not-4",
    title: "Expired Medicine",
    message: "Panadol Joint 665mg has expired on 2026-05-20 and must be removed.",
    type: "expired",
    createdAt: "2026-07-12T08:00:00Z",
    read: true,
    medicineId: "med-4"
  }
];
