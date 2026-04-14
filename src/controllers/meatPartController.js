const {
  getAllMeatParts,
  getMeatPartById,
  createMeatPart,
  updateMeatPart,
  deleteMeatPart,
} = require("../services/meatPartService");

exports.listMeatParts = async (req, res, next) => {
  try {
    const items = await getAllMeatParts();
    res.json({ status: "success", data: items });
  } catch (error) {
    next(error);
  }
};

exports.getMeatPart = async (req, res, next) => {
  try {
    const item = await getMeatPartById(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ status: "fail", message: "Meat part not found" });
    }
    res.json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.createMeatPart = async (req, res, next) => {
  try {
    const item = await createMeatPart(req.body);
    res.status(201).json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.updateMeatPart = async (req, res, next) => {
  try {
    const item = await updateMeatPart(Number(req.params.id), req.body);
    res.json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.deleteMeatPart = async (req, res, next) => {
  try {
    await deleteMeatPart(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
