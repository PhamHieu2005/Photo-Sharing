const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();

router.post("/:photo_id", async (req, res) => {
  const { photo_id } = req.params;
  const { comment } = req.body || {};

  if (!comment || comment.trim() === "") {
    return res.status(400).send("Comment cannot be empty");
  }

  try {
    const photo = await Photo.findById(photo_id);
    if (!photo) {
      return res.status(400).send("Photo not found");
    }

    const newComment = {
      comment: comment.trim(),
      date_time: new Date(),
      user_id: req.session.user._id,
    };

    photo.comments.push(newComment);
    await photo.save();

    const addedComment = photo.comments[photo.comments.length - 1];

    res.json({
      _id: addedComment._id,
      comment: addedComment.comment,
      date_time: addedComment.date_time,
      user: {
        _id: req.session.user._id,
        first_name: req.session.user.first_name,
        last_name: req.session.user.last_name,
      },
    });
  } catch (err) {
    console.error("Error adding comment:", err);
    res.status(400).send("Invalid photo ID");
  }
});

module.exports = router;
