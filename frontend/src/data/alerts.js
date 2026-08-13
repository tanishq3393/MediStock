const alerts = [
  {
    id: 1,
    type: "low-stock",
    title: "Insulin Injection is critically low",
    message:
      "Current stock is below the minimum required level.",
    medicine: "Insulin Injection",
    quantity: 42,
    hospital: "City Hospital",
    date: "Today",
    action: "View Inventory",
    read: false,
  },

  {
    id: 2,
    type: "expiry",
    title: "Cough Syrup is expiring soon",
    message:
      "This medicine is approaching its expiry date and should be redistributed or used first.",
    medicine: "Cough Syrup",
    quantity: 145,
    hospital: "General Hospital",
    date: "Today",
    action: "View Inventory",
    read: false,
  },

  {
    id: 3,
    type: "low-stock",
    title: "Azithromycin stock is low",
    message:
      "Current stock is significantly below the hospital requirement.",
    medicine: "Azithromycin 500mg",
    quantity: 75,
    hospital: "Rural Hospital",
    date: "Yesterday",
    action: "View Requirement",
    read: false,
  },

  {
    id: 4,
    type: "transfer",
    title: "Transfer suggestion available",
    message:
      "Community Health Center has excess ORS Powder that can help Rural Hospital.",
    medicine: "ORS Powder",
    quantity: 200,
    hospital: "Rural Hospital",
    date: "Yesterday",
    action: "View Transfer",
    read: true,
  },

  {
    id: 5,
    type: "expiry",
    title: "Ceftriaxone Injection approaching expiry",
    message:
      "Consider prioritizing this batch for distribution before expiry.",
    medicine: "Ceftriaxone Injection",
    quantity: 35,
    hospital: "District Hospital",
    date: "2 days ago",
    action: "View Inventory",
    read: true,
  },

  {
    id: 6,
    type: "expired",
    title: "Expired medicine detected",
    message:
      "An expired medicine batch requires immediate removal from active stock.",
    medicine: "Expired Medicine Batch",
    quantity: 20,
    hospital: "District Hospital",
    date: "3 days ago",
    action: "Review Stock",
    read: true,
  },
];

export default alerts;