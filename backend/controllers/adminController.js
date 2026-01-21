import Complaint from "../models/Complaint.js";

export const getYearWiseStats = async (req, res) => {
  const stats = await Complaint.aggregate([
    {
      $group: {
        _id: { $year: "$createdAt" },
        total: { $sum: 1 },
        solved: {
          $sum: {
            $cond: [{ $in: ["$status", ["resolved", "verified"]] }, 1, 0]
          }
        }
      }
    },
    { $sort: { "_id": 1 } }
  ]);

  res.json(stats);
};
