const express = require("express");
const router = express.Router();
const { register, login } = require("../controller/authController");
router.post("/users", register);
router.post("/users", login);
module.exports = router;