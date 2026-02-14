require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const bcrypt = require("bcrypt");
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
.then(() =>{
    console.log("connected Successfully");
})
.catch((error) =>{
    console.log(error);
})
app.use(express.json());

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is Running ${port}`);
});
const User = require("./models/User");
app.post("/register", async(req,res) =>{
    try{
        const{userName, email, password, role} = req.body;
        if(!userName || !email || !password) return res.status(408).json({ msg: "Missing Data"});
        const exitUser = await User.findOne({email});
        if (exitUser) return res.status(400).json({ msg: "Account Already Exist"});
       
        
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
         userName,
         email,
         password: hashPassword,
         role
})
       res.status(201).json({
        msg:"Done Created User",
        data: user
});

    }
    catch(error){
        console.log(error);

    }
});

app.post("/login", async(req,res) =>{
    try{
        const{email, password}= req.body;
        if (!email || !password) {
            return res.status(400).json({ msg: "Missing Data"});       
        }
        const user = await User.findOne({email});
        if (!user) {
            return res
            .status(400)
            .json({ msg: "Account Not Found"});
        }
        const matchPassword = await bcrypt.compare(password, user.password);
        if (!matchPassword) {
            return res.status(400).json({msg: "Invalid Password"});
        }
        const authCode = Buffer.from(user._id.toString()).toString("base64");

        res.status(200).json({
            msg: "Success Login",
            data: authCode
        });
    }
    catch(error){
        console.log(error);
    }
})
