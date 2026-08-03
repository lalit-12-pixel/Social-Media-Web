const {model}=require("mongoose");
const PostSchema=require("../schema/PostSchema");
const PostModel=new model("Posts",PostSchema);
module.exports=PostModel;