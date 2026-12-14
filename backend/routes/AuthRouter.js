const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { login_name, password } = req.body;

    if (!login_name) {
      return res.status(400).send("Login name is required");
    }

    if (!password) {
      return res.status(400).send("Password is required");
    }

    const user = await User.findOne({ login_name: String(login_name).trim() });

    if (!user) {
      return res.status(400).send("Invalid login name");
    }

    if (user.password !== password) {
      return res.status(400).send("Invalid password");
    }

    req.session.user = {
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      login_name: user.login_name,
    };

    // Không trả về password
    res.json(req.session.user);
  } catch (err) {
    console.error("Login error:", err);
    res.status(400).send("Login failed");
  }
});

router.post("/logout", (req, res) => {
  if (!req.session.user) {
    return res.status(400).send("User is not logged in");
  }

  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Logout failed");
    }
    res.json({ message: "Logged out successfully" });
  });
});

module.exports = router;
