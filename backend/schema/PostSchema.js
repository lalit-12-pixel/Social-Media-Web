const { Schema } = require("mongoose");

const PostSchema = new Schema(
  {
    User: {
      type: Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    Description: {
      type: String,
      required: true,
      trim: true,
    },
    ImgUrl: {
      type: String,
      default: "",
    },
    Likes: {
      type: Number,
      default: 0,
    },
    Dislikes: {
      type: Number,
      default: 0,
    },
    Comments: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = PostSchema;
