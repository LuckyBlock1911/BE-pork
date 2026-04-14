const prisma = require("../prisma/client");

exports.getAllInventory = async () =>
  prisma.inventory.findMany({ include: { meatPart: true } });

exports.getInventoryById = async (id) =>
  prisma.inventory.findUnique({
    where: { id },
    include: { meatPart: true },
  });

exports.createInventory = async (payload) =>
  prisma.inventory.create({
    data: {
      meatPart: { connect: { id: Number(payload.meatPartId) } },
      quantity: Number(payload.quantity),
      date: payload.date ? new Date(payload.date) : undefined,
    },
    include: { meatPart: true },
  });

exports.updateInventory = async (id, payload) =>
  prisma.inventory.update({
    where: { id },
    data: {
      meatPart: payload.meatPartId ? { connect: { id: Number(payload.meatPartId) } } : undefined,
      quantity: payload.quantity !== undefined ? Number(payload.quantity) : undefined,
      date: payload.date ? new Date(payload.date) : undefined,
    },
    include: { meatPart: true },
  });

exports.deleteInventory = async (id) =>
  prisma.inventory.delete({
    where: { id },
  });
