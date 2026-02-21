const Expert = require("../models/Expert");

exports.getExperts = async (req, res) => {
  try {
    const { page = 1, limit = 5, search = "", category } = req.query;

    const query = {
      name: { $regex: search, $options: "i" }
    };

    if (category) query.category = category;

    const experts = await Expert.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Expert.countDocuments(query);

    res.json({ experts, total });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getExpertById = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);
    if (!expert) return res.status(404).json({ message: "Not found" });

    res.json(expert);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};