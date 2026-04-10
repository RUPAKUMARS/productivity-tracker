const router = require("express").Router();
const Activity = require("../models/Activity");

// Save activity
router.post("/save", async (req, res) => {
    const { site, time } = req.body;

    const activity = new Activity({ site, time });
    await activity.save();

    res.json({ message: "Saved" });
});

// Get all data
router.get("/", async (req, res) => {
    const data = await Activity.find();
    res.json(data);
});

module.exports = router;