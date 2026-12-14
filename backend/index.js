const express = require("express");
const app = express();
const cors = require("cors");
const session = require("express-session");
const path = require("path");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const AuthRouter = require("./routes/AuthRouter");
const CommentRouter = require("./routes/CommentRouter");
const RegisterRouter = require("./routes/RegisterRouter");
const requireAuth = require("./middleware/authMiddleware");

dbConnect();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());

// session
app.use(
  session({
    secret: "photo-sharing-secret-key",
    resave: false,
    saveUninitialized: false,
  })
);

// Routes không cần đăng nhập
app.use("/admin", AuthRouter);
app.use("/user", RegisterRouter); // chỉ có POST /user (đăng ký)

// Routes cần đăng nhập
app.use("/user", requireAuth, UserRouter);
app.use("/photosOfUser", requireAuth, PhotoRouter); // GET /photosOfUser/:id
app.use("/photos", requireAuth, PhotoRouter);       // POST /photos/new
app.use("/commentsOfPhoto", requireAuth, CommentRouter);
app.use("/images", requireAuth, express.static(path.join(__dirname, "images")));

app.listen(8081, () => {
  console.log("server listening on port 8081");
});
