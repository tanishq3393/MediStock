const hospitals = [
  {
    id: 1,
    name: "City Hospital",
    code: "HSP-001",
    type: "Government Hospital",
    location: "Mumbai",
    district: "Mumbai",
    state: "Maharashtra",
    contact: "+91 98765 43210",
    email: "cityhospital@gov.in",
    totalMedicines: 128,
    status: "Active",
    inventory: [
      {
        name: "Paracetamol 500mg",
        stock: 850,
        minimumStock: 300,
      },
      {
        name: "Insulin Injection",
        stock: 42,
        minimumStock: 100,
      },
    ],
  },

  {
    id: 2,
    name: "District Hospital",
    code: "HSP-002",
    type: "Government Hospital",
    location: "Thane",
    district: "Thane",
    state: "Maharashtra",
    contact: "+91 98765 43211",
    email: "districthospital@gov.in",
    totalMedicines: 96,
    status: "Active",
    inventory: [
      {
        name: "Vitamin B Complex",
        stock: 620,
        minimumStock: 200,
      },
      {
        name: "Ceftriaxone Injection",
        stock: 35,
        minimumStock: 80,
      },
    ],
  },

  {
    id: 3,
    name: "General Hospital",
    code: "HSP-003",
    type: "Government Hospital",
    location: "Navi Mumbai",
    district: "Raigad",
    state: "Maharashtra",
    contact: "+91 98765 43212",
    email: "generalhospital@gov.in",
    totalMedicines: 112,
    status: "Active",
    inventory: [
      {
        name: "Cough Syrup",
        stock: 145,
        minimumStock: 100,
      },
      {
        name: "Cetirizine 10mg",
        stock: 450,
        minimumStock: 200,
      },
    ],
  },

  {
    id: 4,
    name: "Rural Hospital",
    code: "HSP-004",
    type: "Rural Hospital",
    location: "Palghar",
    district: "Palghar",
    state: "Maharashtra",
    contact: "+91 98765 43213",
    email: "ruralhospital@gov.in",
    totalMedicines: 74,
    status: "Active",
    inventory: [
      {
        name: "Azithromycin 500mg",
        stock: 75,
        minimumStock: 150,
      },
      {
        name: "Paracetamol 500mg",
        stock: 180,
        minimumStock: 100,
      },
    ],
  },

  {
    id: 5,
    name: "Community Health Center",
    code: "HSP-005",
    type: "Health Center",
    location: "Pune",
    district: "Pune",
    state: "Maharashtra",
    contact: "+91 98765 43214",
    email: "chc@gov.in",
    totalMedicines: 61,
    status: "Active",
    inventory: [
      {
        name: "ORS Powder",
        stock: 1200,
        minimumStock: 500,
      },
      {
        name: "Cetirizine 10mg",
        stock: 320,
        minimumStock: 150,
      },
    ],
  },
];

export default hospitals;