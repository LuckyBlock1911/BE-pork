const {
  getAllOrders,
  getOrderById,
  createOrder,
} = require("../services/orderService");

exports.listOrders = async (req, res, next) => {
  try {
    const items = await getAllOrders();
    res.json({ status: "success", data: items });
  } catch (error) {
    next(error);
  }
};

exports.getOrder = async (req, res, next) => {
  try {
    const item = await getOrderById(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    const item = await createOrder(req.body);
    res.status(201).json({ status: "success", data: item });
  } catch (error) {
    next(error);
  }
};
