const prisma = require("../prisma/client");

exports.getOverview = async () => {
  const totalProducts = await prisma.meatPart.count();
  const inventoryAggregate = await prisma.inventory.aggregate({
    _sum: { quantity: true },
  });
  const totalOrders = await prisma.order.count();
  const revenueAggregate = await prisma.order.aggregate({
    _sum: { totalPrice: true },
  });

  return {
    totalProducts,
    totalInventoryQuantity: inventoryAggregate._sum.quantity || 0,
    totalOrders,
    totalRevenue: revenueAggregate._sum.totalPrice || 0,
  };
};
