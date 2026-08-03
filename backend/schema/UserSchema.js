const { Schema } = require("mongoose");

const UserSchema = new Schema(
  {
    UserName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    Email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    Name: {
      type: String,
      required: true,
      trim: true,
    },
    Password: {
      type: String,
      required: true,
    },
    DOB: {
      type: Date,
    },
    About: {
      type: String,
      default: "",
      trim: true,
    },
    ProfileImage: {
      type: String,
      default: "",
    },
    Location: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = UserSchema;
