const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();

const authRouter = require("./routes/authRoutes");
const logRouter = require("./routes/logRoutes");
app.use(cors());
app.use(express.json());
app.use("/auth",authRouter);
app.use("/logs",logRouter);
mongoose.connect("mongodb://127.0.0.1:27017/affordmed");
app.listen(5000,()=>{
    console.log("connected");
})