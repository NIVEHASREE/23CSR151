const express = require("express");
const router = express.Router();
const Log = require("../model/Log");

router.post("/add", async (req,res)=>{
    middleware.validate(req,res,next);
    const {stack,level,package,message}=req.body;
    const newLog = new Log({stack,level,package,message});
    await newLog.save();
    res.status(200).json({
        message:"Log created successfully"
    })
});
module.exports=router;