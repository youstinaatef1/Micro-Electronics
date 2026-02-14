//require mongoose
//create schema
//create model
//export
const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    userName:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        minlength: 6
    },
    role:{
        type: String,
        enum:["admin","user"],
        default:"user"
    }
},{timestamps: true});
const User = mongoose.model("User" ,userSchema);
module.exports = User;