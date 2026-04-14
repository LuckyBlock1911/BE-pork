const prisma = require("../prisma/client");

exports.getAllMeatParts = async () =>
  prisma.meatPart.findMany({ include: { inventories: true, orderItems: true } });

exports.getMeatPartById = async (id) =>
  prisma.meatPart.findUnique({
    where: { id },
    include: { inventories: true, orderItems: true },
  });

exports.createMeatPart = async (payload) =>
  prisma.meatPart.create({
    data: {
      name: payload.name,
      price: Number(payload.price),
    },
  });

exports.updateMeatPart = async (id, payload) =>
  prisma.meatPart.update({
    where: { id },
    data: {
      name: payload.name,
      price: payload.price !== undefined ? Number(payload.price) : undefined,
    },
  });

exports.deleteMeatPart = async (id) =>
  prisma.meatPart.delete({
    where: { id },
  });
