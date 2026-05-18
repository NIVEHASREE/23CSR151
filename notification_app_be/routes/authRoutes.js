const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");

const User = require("../model/User");
const middleware = require("../logging_middleware/middleware");


router.post("/signup",async (req,res)=>{
    try{
        const {name,email,password} = req.body;
        if(name==null || email==null){
            res.status(500).json({
                success:false,
                message:"enter all fields"
            });
        }
        const id = parseInt(Math.random()*1000);
        const hashedPassword = bcrypt.hash(password,10);
        const user = new User({
            id:id,name,email,password:hashedPassword
        })
        console.log(typeof(hashedPassword));
        await user.save();
        res.status(200).json({
            success:true,
            email,
            message:"User created successfully"
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message + "user was not created"
        });
    }
});

router.get("/login",async (req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await User.find({email:email});
        if(!user){
            res.status(401).json({
                success:false,
                message:"User not found"
            });
        }
        if(!bcrypt.compare(password,user.password)){
            res.status(501).json({
                success:false,
                message:"Incorrect password"
            });
        }
        else res.send("Logged in successfully");
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        });
    }
});

module.exports=router;