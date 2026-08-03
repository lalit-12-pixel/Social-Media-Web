const express = require("express");
const router = express.Router();

const CheckSession = require("../middleware/sessionCheck");

const {
  GetAllPostsController,
  DeletePostsController,
  UpdatePostsController,
} = require("../controller/PostControler");

router.get("/getallposts", GetAllPostsController);
router.delete("/deleteposts", CheckSession, DeletePostsController);
router.put("/updateposts", CheckSession, UpdatePostsController);

module.exports = router;