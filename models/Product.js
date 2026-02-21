const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName:{
        type: String,
    },
    price:{
        type: Number
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

})
const Product = mongoose.model("Product" ,productSchema);
module.exports = Product;