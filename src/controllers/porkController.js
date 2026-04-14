const {
  findAllPork,
  createPorkItem,
  findPorkById,
} = require("../services/porkService");

exports.listPork = async (req, res, next) => {
  try {
    const items = await findAllPork();
    res.json({ status: "success", data: items });
  } catch (error) {
    next(error);
  }
};

exports.createPork = async (req, res, next) => {
  try {
    const item = await createPorkItem(req.body);
    res.status(201).json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.getPorkById = async (req, res, next) => {
  try {
    const item = await findPorkById(Number(req.params.id));

    if (!item) {
      return res.status(404).json({ status: "fail", message: "Pork item not found" });
    }

    res.json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};
