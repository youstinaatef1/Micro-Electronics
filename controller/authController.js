const { models } = require("mongoose");
const User = require("../models/User");
const register = async(req, res) => {
     try{
        const{userName, email, password, role} = req.body;
        if(!userName || !email || !password) return res.status(408).json({ msg: "Missing Data"});
        const exitUser = await User.findOne({email});
        if (exitUser) return res.status(400).json({ msg: "Account Already Exist"});
       
        
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
        userId : _id,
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
}
const login = async(req, res) => {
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
}

module.exports = {
    register,
    login
}