const porkItems = [
  {
    id: 1,
    name: "Thịt ba chỉ",
    category: "Ba chỉ",
    weight: 12.5,
    price: 190000,
  },
  {
    id: 2,
    name: "Thịt nạc vai",
    category: "Nạc vai",
    weight: 8.2,
    price: 165000,
  },
];

exports.findAllPork = async () => porkItems;

exports.findPorkById = async (id) => porkItems.find((item) => item.id === id);

exports.createPorkItem = async (payload) => {
  const nextId = Math.max(0, ...porkItems.map((item) => item.id)) + 1;
  const newItem = {
    id: nextId,
    name: payload.name || "",
    category: payload.category || "Chưa xác định",
    weight: Number(payload.weight) || 0,
    price: Number(payload.price) || 0,
  };
  porkItems.push(newItem);
  return newItem;
};

exports.getPorkSummary = async () => {
  const totalItems = porkItems.length;
  const totalWeight = porkItems.reduce((sum, item) => sum + item.weight, 0);
  const averagePrice = totalItems ? porkItems.reduce((sum, item) => sum + item.price, 0) / totalItems : 0;
  const categories = [...new Set(porkItems.map((item) => item.category))];

  return { totalItems, totalWeight, averagePrice, categories };
};
