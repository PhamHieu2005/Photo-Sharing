// Xóa toàn bộ dữ liệu rồi nạp lại dữ liệu mẫu: node db/dbLoad.js
const mongoose = require("mongoose");
require("dotenv").config();

const { users, photos } = require("../modelData/models");
const User = require("./userModel");
const Photo = require("./photoModel");
const SchemaInfo = require("./schemaInfo");

const versionString = "1.0";

async function dbLoad() {
  await mongoose.connect(process.env.DB_URL);
  await User.deleteMany({});
  await Photo.deleteMany({});
  await SchemaInfo.deleteMany({});

  // MongoDB tự sinh _id mới, nên lưu lại để nối ảnh và bình luận với đúng người
  const realIds = {};
  for (const { _id, ...data } of users) {
    const user = await User.create(data);
    realIds[_id] = user._id;
  }

  for (const photo of photos) {
    await Photo.create({
      file_name: photo.file_name,
      date_time: photo.date_time,
      user_id: realIds[photo.user_id],
      comments: (photo.comments || []).map((c) => ({
        comment: c.comment,
        date_time: c.date_time,
        user_id: realIds[c.user._id],
      })),
    });
  }

  const schemaInfo = await SchemaInfo.create({ version: versionString });
  console.log("SchemaInfo version", schemaInfo.version);

  console.log(`Đã nạp ${users.length} người dùng và ${photos.length} ảnh`);
  await mongoose.disconnect();
}

dbLoad();
