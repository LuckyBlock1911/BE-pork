module.exports = (req, res) => {
  res.status(404).json({
    status: "fail",
    message: "API endpoint not found",
  });
};
