const express = require("express");
const router = express.Router();
const {
  AddUserController,
  DeleteUserController,
  UpdateUserController,
  LoginController,
  LogoutController,
} = require("../controller/UserController");

const CheckSession = require("../middleware/sessionCheck");


router.get("/checksession", CheckSession, (req, res) => {
  res.json({
    success: true,
    user: req.session.user,
  });
});
router.post("/signup", AddUserController);
router.post("/login", LoginController);
router.post("/logout", LogoutController);
router.delete("/deleteuser", CheckSession, DeleteUserController);
router.put("/updateuser", CheckSession, UpdateUserController);
module.exports = router;
