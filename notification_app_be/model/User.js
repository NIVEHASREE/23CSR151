const mongoose = require("mongoose");
const { type } = require("node:os");

const userSchema = new mongoose.Schema({
    id:{type:Number, required:true},
    name:String,
    email:{type:String, required:true},
    password:{type:Object,required:true}
});

module.exports = new mongoose.model("User",userSchema);