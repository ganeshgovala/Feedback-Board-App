const validateUser = (req, res, next) => {
    const {name, email, password} = req.body;

    if(!name || !email || !password) {
        return res.send(400).json({
            message : "All the fields are required"
        });
    }

    if(name.trim() == "" || email.trim() == "" || password.trim() == "") {
        return res.send(400).json({
            message : "Please fill the required fields"
        });
    }

    next();
}


const validateLogin = (req, res, next) => {
    const {email, password} = req.body;

    if(!email, !password) {
        return res.status(500).json({
            message : "Please enter the required credentials"
        })
    }

    if(email.trim() == "" || password.trim() == "") {
        return res.status(500).json({
            message : "Please enter the required credentials"
        })
    }

    next();
}

module.exports = {
    validateUser,
    validateLogin
}