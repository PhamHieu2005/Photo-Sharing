const express = require("express");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

const multer = require("multer");
const path = require("path");

// Ảnh lưu vào backend/images với tên duy nhất, chỉ nhận file ảnh
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../images"));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
});

router.post("/new", upload.single("photo"), async (req, res) => {
  if (!req.file) {
    return res.status(400).send("No photo uploaded");
  }
  try {
    const newPhoto = new Photo({
      file_name: req.file.filename,
      date_time: new Date(),
      user_id: req.session.user._id,
      comments: [],
    });
    await newPhoto.save();
    res.json({
      _id: newPhoto._id,
      file_name: newPhoto.file_name,
      date_time: newPhoto.date_time,
      user_id: newPhoto.user_id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

router.get("/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).send("Invalid user ID");
    }

    const photos = await Photo.find(
      { user_id: userId },
      "_id user_id comments file_name date_time"
    ).populate("comments.user_id", "_id first_name last_name");

    const formattedPhotos = photos.map((photo) => ({
      _id: photo._id,
      user_id: photo.user_id,
      file_name: photo.file_name,
      date_time: photo.date_time,
      comments: photo.comments.map((comment) => ({
        _id: comment._id,
        comment: comment.comment,
        date_time: comment.date_time,
        user: comment.user_id
          ? {
              _id: comment.user_id._id,
              first_name: comment.user_id.first_name,
              last_name: comment.user_id.last_name,
            }
          : null,
      })),
    }));

    res.json(formattedPhotos);
  } catch (err) {
    console.error(err);
    res.status(400).send("Invalid user ID format");
  }
});

module.exports = router;
