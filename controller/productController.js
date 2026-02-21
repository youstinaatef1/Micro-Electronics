// const { models } = require("mongoose");
// const Product = require("../models/Product");
// const User = require("../models/User");
// const product = async(req,res) =>{
// try{
//     // if (!req.user || req.user.role !== "admin") {
//     //         return res.status(403).json({ msg: "Access denied. Admin only" });
//     //     }
//         const{productName, price , userId} = req.body;

//         const user = await User.findById(userId);

//         if(!productName || !price) return res.status(408).json({ msg: "Not Admin"});
//         const product = await Product.findOne({productName});
//         if (product) return res.status(400).json({ msg: "Account Already Exist"});
//         const newProduct = await Product.create({
//         productName,
//         price
// })
//        res.status(201).json({
//         msg:"Done Created User",
//         data: newProduct
// });
//     }
//     catch(error){
//         console.log(error);
//     }
// }

// module.exports = {
//    product
// }
const Product = require("../models/Product");
const User = require("../models/User");

const product = async (req, res) => {
  try {
    const { productName, price, userId } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ msg: "User not found" });

    if (user.role !== "admin") {
      return res.status(403).json({ msg: "Only admin can add products" });
    }

    if (!productName || !price) {
      return res.status(400).json({ msg: "Please enter all fields" });
    }

    const existingProduct = await Product.findOne({ productName });
    if (existingProduct) {
      return res.status(400).json({ msg: "Product already exists" });
    }

    const newProduct = await Product.create({
      productName,
      price,
    });

    res.status(201).json({
      msg: "Product created successfully",
      data: newProduct,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = { product };