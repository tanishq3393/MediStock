const dashboardData = {
  stats: {
    totalMedicines: 128,
    lowStock: 12,
    expiringSoon: 8,
    pendingTransfers: 6,
    hospitals: 5,
  },

  stockOverview: {
    available: 82,
    lowStock: 12,
    critical: 6,
    expired: 3,
  },

  recentTransfers: [
    {
      id: 1,
      medicine: "Paracetamol 500mg",
      quantity: 200,
      from: "City Hospital",
      to: "District Hospital",
      status: "Pending",
    },
    {
      id: 2,
      medicine: "ORS Powder",
      quantity: 200,
      from: "Community Health Center",
      to: "Rural Hospital",
      status: "In Transit",
    },
    {
      id: 3,
      medicine: "Vitamin B Complex",
      quantity: 50,
      from: "District Hospital",
      to: "Rural Hospital",
      status: "Approved",
    },
    {
      id: 4,
      medicine: "Cetirizine 10mg",
      quantity: 100,
      from: "General Hospital",
      to: "Rural Hospital",
      status: "Completed",
    },
  ],

  expiringMedicines: [
    {
      id: 1,
      name: "Cough Syrup",
      stock: 145,
      expiry: "2026-09-05",
      hospital: "General Hospital",
    },
    {
      id: 2,
      name: "Insulin Injection",
      stock: 42,
      expiry: "2026-10-10",
      hospital: "City Hospital",
    },
    {
      id: 3,
      name: "Ceftriaxone Injection",
      stock: 35,
      expiry: "2026-11-18",
      hospital: "District Hospital",
    },
  ],

  lowStockMedicines: [
    {
      id: 1,
      name: "Insulin Injection",
      stock: 42,
      minimumStock: 100,
      hospital: "City Hospital",
    },
    {
      id: 2,
      name: "Azithromycin 500mg",
      stock: 75,
      minimumStock: 150,
      hospital: "Rural Hospital",
    },
    {
      id: 3,
      name: "Ceftriaxone Injection",
      stock: 35,
      minimumStock: 80,
      hospital: "District Hospital",
    },
    {
      id: 4,
      name: "Amoxicillin 250mg",
      stock: 180,
      minimumStock: 250,
      hospital: "City Hospital",
    },
  ],

  monthlyTransfers: [
    {
      month: "Jan",
      transfers: 18,
    },
    {
      month: "Feb",
      transfers: 24,
    },
    {
      month: "Mar",
      transfers: 21,
    },
    {
      month: "Apr",
      transfers: 30,
    },
    {
      month: "May",
      transfers: 27,
    },
    {
      month: "Jun",
      transfers: 35,
    },
    {
      month: "Jul",
      transfers: 42,
    },
    {
      month: "Aug",
      transfers: 38,
    },
  ],
};

export default dashboardData;