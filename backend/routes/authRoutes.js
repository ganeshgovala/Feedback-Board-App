const express = require("express");
const { signupController, loginController } = require("../controllers/authController");
const { validateUser, validateLogin } = require("../middlewares/validateUser");

const router = express.Router();

router.post("/signup", validateUser,signupController);
router.post("/login", validateLogin, loginController);

module.exports = router;