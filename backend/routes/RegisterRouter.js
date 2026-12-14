const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

// Trường bắt buộc phải là chuỗi khác rỗng; trường tùy chọn được bỏ trống nhưng nếu có thì phải là chuỗi
const isNonEmptyString = (v) => typeof v === "string" && v.trim() !== "";
const isOptionalString = (v) => v === undefined || v === null || typeof v === "string";

router.post("/", async (req, res) => {
  const {
    login_name,
    password,
    first_name,
    last_name,
    location,
    description,
    occupation,
  } = req.body || {};

  if (!isNonEmptyString(login_name)) {
    return res.status(400).send("login_name is required");
  }

  if (!isNonEmptyString(password)) {
    return res.status(400).send("password is required");
  }

  if (!isNonEmptyString(first_name)) {
    return res.status(400).send("first_name is required");
  }

  if (!isNonEmptyString(last_name)) {
    return res.status(400).send("last_name is required");
  }

  for (const [name, value] of Object.entries({ location, description, occupation })) {
    if (!isOptionalString(value)) {
      return res.status(400).send(`${name} must be a string`);
    }
  }

  // Kiểm tra trùng và lưu cùng một giá trị đã cắt khoảng trắng, để "ian " không tạo được user "ian" thứ hai
  const loginName = login_name.trim();

  try {
    const existingUser = await User.findOne({ login_name: loginName });
    if (existingUser) {
      return res.status(400).send("login_name already exists");
    }

    const newUser = new User({
      login_name: loginName,
      password: password,
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      location: location?.trim() || "",
      description: description?.trim() || "",
      occupation: occupation?.trim() || "",
    });

    await newUser.save();

    res.json({
      _id: newUser._id,
      login_name: newUser.login_name,
      first_name: newUser.first_name,
      last_name: newUser.last_name,
    });
  } catch (err) {
    console.error("Error registering user:", err);
    res.status(400).send("Registration failed");
  }
});

module.exports = router;
