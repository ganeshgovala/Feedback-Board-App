const authModel = require("../models/authModel");
const bcrypt = require("bcrypt");

const signupController = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const response = authModel.signUp(name, email, hashedPassword);

        res.status(200).json({
            message : "Signup successfull"
        })
    } catch(e) {
        res.status(500).json({
            message : "Signup failed. Please try again later",
            error : e.message
        });
    }
}

const loginController = async (req, res) => {
    try {
        const {email, password} = req.body;

        const response = authModel.login(email);

        const isAuthenticated = await bcrypt.compare(password, response.password);

        console.log(isAuthenticated);

        if(!isAuthenticated) {
            return res.status(403).json({
                message : "Invalid Credentials"
            })
        }

        res.status(200).json({
            message : "Login successfull",
        })
    } catch(e) {
        res.status(500).json({
            message : "Login failed. Please try again later",
            error : e.message
        })
    }
}

module.exports = {
    signupController,
    loginController
}