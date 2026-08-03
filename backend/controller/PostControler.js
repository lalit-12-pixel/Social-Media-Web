const GetAllPostsController = (req, res) => {
  res.send("All posts");
};

const DeletePostsController = (req, res) => {
  res.send("Post deleted");
};

const UpdatePostsController = (req, res) => {
  res.send("Post updated");
};

module.exports = {
  GetAllPostsController,
  DeletePostsController,
  UpdatePostsController,
};
