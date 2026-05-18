const mongoose = require("mongoose");
const { type } = require("node:os");

const logSchema = new mongoose.Schema({
    stack:{type:String, required:true},
    level:{type:String},
    package:String,
    message:String
});

module.exports = new mongoose.model("Log",logSchema);