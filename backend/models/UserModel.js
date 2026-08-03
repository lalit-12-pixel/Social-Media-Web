const {model}=require("mongoose");
const UserSchema=require("../schema/UserSchema");
const UserModel=new model("Users",UserSchema);
module.exports=UserModel;