const { getOverview } = require("../services/dashboardService");

exports.getOverview = async (req, res, next) => {
  try {
    const summary = await getOverview();

    res.json({
      status: "success",
      data: {
        dashboard: summary,
      },
    });
  } catch (error) {
    next(error);
  }
};
