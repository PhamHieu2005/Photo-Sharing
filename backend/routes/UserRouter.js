const express = require("express");
const User = require("../db/userModel");
const Photo = require("../db/photoModel");
const router = express.Router();

router.get("/list", async (req, res) => {
  try {
    const users = await User.find({}, "_id first_name last_name");
    const usersWithPhotoCounts = await Promise.all(
      users.map(async (user) => {
        const photoCount = await Photo.countDocuments({ user_id: user._id });
        return {
          _id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
          photo_count: photoCount,
        };
      })
    );
    res.json(usersWithPhotoCounts);
  } catch (err) {
    res.status(500).send("Failed to fetch user list");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(
      req.params.id,
      "_id first_name last_name location description occupation"
    );
    if (!user) {
      return res.status(400).send("Invalid user ID");
    }
    res.json(user);
  } catch (err) {
    res.status(400).send("Invalid user ID format");
  }
});

module.exports = router;
