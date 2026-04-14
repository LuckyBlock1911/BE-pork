const prisma = require("../prisma/client");

exports.getAllOrders = async () =>
  prisma.order.findMany({ include: { items: { include: { meatPart: true } } } });

exports.getOrderById = async (id) =>
  prisma.order.findUnique({
    where: { id },
    include: { items: { include: { meatPart: true } } },
  });

exports.createOrder = async (payload) => {
  const items = Array.isArray(payload.items) ? payload.items : [];

  if (items.length === 0) {
    throw new Error("Order must contain at least one item");
  }

  const meatPartIds = items.map((item) => Number(item.meatPartId));
  const meatParts = await prisma.meatPart.findMany({
    where: { id: { in: meatPartIds } },
  });

  if (meatParts.length !== meatPartIds.length) {
    throw new Error("One or more meat parts do not exist");
  }

  const preparedItems = items.map((item) => {
    const meatPart = meatParts.find((part) => part.id === Number(item.meatPartId));
    const price = item.price !== undefined ? Number(item.price) : meatPart.price;

    return {
      meatPartId: meatPart.id,
      quantity: Number(item.quantity),
      price,
    };
  });

  const totalPrice = preparedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return prisma.order.create({
    data: {
      totalPrice,
      items: {
        create: preparedItems,
      },
    },
    include: { items: { include: { meatPart: true } } },
  });
};
