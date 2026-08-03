const UserModel = require("../models/UserModel");
const AddUserController = async (req, res) => {
  try {
    const NewUser = new UserModel({
      UserName: req.body.UserName,
      Email: req.body.Email,
      Name: req.body.Name,
      Password: req.body.Password,
    });

    await NewUser.save();

    req.session.user = NewUser;

    req.session.save((err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Failed to save session",
        });
      }

      return res.status(201).json({
        success: true,
        message: "User created successfully",
        user: NewUser,
      });
    });
  } catch (err) {
    console.log(err);

    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
};

const LoginController = async (req, res) => {
  try {
    const user = await UserModel.findOne({
      Email: req.body.Email,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.Password !== req.body.Password) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    req.session.user = user;

    req.session.save((err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Failed to save session",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Login successful",
        user,
      });
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const LogoutController = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Failed to Logout",
      });
    }

    res.clearCookie("connect.sid");
    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  });
};

const DeleteUserController = (req, res) => {
  res.send("User deleted");
};

const UpdateUserController = async (req, res) => {
  try {
    const updatedData = {
      Name: req.body.Name,
      UserName: req.body.UserName,
      About: req.body.About,
      Location: req.body.Location,
      DOB: req.body.DOB,
    };

    if (req.file) {
      updatedData.ProfileImage = req.file.path;
    }
    console.log(req.file);
    const updatedUser = await UserModel.findByIdAndUpdate(
      req.session.user._id,
      updatedData,
      { new: true },
    );

    req.session.user = updatedUser;

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};

module.exports = {
  AddUserController,
  DeleteUserController,
  UpdateUserController,
  LoginController,
  LogoutController,
};
