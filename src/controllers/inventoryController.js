const {
  getAllInventory,
  getInventoryById,
  createInventory,
  updateInventory,
  deleteInventory,
} = require("../services/inventoryService");

exports.listInventory = async (req, res, next) => {
  try {
    const items = await getAllInventory();
    res.json({ status: "success", data: items });
  } catch (error) {
    next(error);
  }
};

exports.getInventory = async (req, res, next) => {
  try {
    const item = await getInventoryById(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ status: "fail", message: "Inventory record not found" });
    }
    res.json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.createInventory = async (req, res, next) => {
  try {
    const item = await createInventory(req.body);
    res.status(201).json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.updateInventory = async (req, res, next) => {
  try {
    const item = await updateInventory(Number(req.params.id), req.body);
    res.json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.deleteInventory = async (req, res, next) => {
  try {
    await deleteInventory(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
