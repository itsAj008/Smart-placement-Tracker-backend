const Application = require("../models/Application");
const mongoose = require("mongoose");

async function getStats(req, res) {
  const [total, grouped] = await Promise.all([
    Application.countDocuments({ user: req.userId }),
    Application.aggregate([
      { $match: { user: { $eq: new mongoose.Types.ObjectId(req.userId) } } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  const byStatus = grouped.reduce((acc, row) => {
    acc[row._id || "Unknown"] = row.count;
    return acc;
  }, {});

  return res.json({ total, byStatus });
}

async function getUpcoming(req, res) {
  const now = new Date();
  const inSevenDays = new Date();
  inSevenDays.setDate(now.getDate() + 7);

  const upcoming = await Application.find({
    user: req.userId,
    deadline: { $gte: now, $lte: inSevenDays },
  })
    .sort({ deadline: 1 })
    .limit(10);

  return res.json(upcoming);
}

module.exports = { getStats, getUpcoming };
