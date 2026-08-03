const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const UserRouter = require("./router/UserRouter");
const PostRouter = require("./router/PostRouter");
const session = require("express-session");
const CheckSession = require("./middleware/sessionCheck");
const app = express();
const mongoose = require("mongoose");
require("dotenv").config();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(bodyParser.json());

app.use(
  session({
    secret: "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
    },
  }),
);
app.get("/", (req, res) => {
  res.send("Working");
});

app.use("/users", UserRouter);
app.use("/posts", PostRouter);

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(3002, () => {
      console.log("Backend Running on port 3002");
    });
  })
  .catch((err) => {
    console.log(err);
  });
