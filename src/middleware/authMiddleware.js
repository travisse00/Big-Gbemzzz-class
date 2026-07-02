const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    // defining a variable to hold the token
    let token;
    // checking if the authorization header exists and starts with "Bearer"
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            // get token from the authorization header
            token = req.headers.authorization.split(" ")[1];
            // verify the token using the secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            // save user info
            req.user = decoded;
            next();
        } catch (error) {
            res.status(401).json({ message: "Unauthorized access" });
        }
    } else {
        res.status(401).json({ message: "Unauthorized access" });
    }
};

const adminMiddleware = (req, res, next) => {
    try {
        // CHECK IF USER EXISTS AND ROLE IS ADMIN
        if (req.user && req.user.role === "admin") {
            next()
        } else {
            res.status(403).json({message: "Access denied, admin only"})
        }
    } catch (error) {
        res.status(401).json({message: "Unauthorized Access"})
    }
}
module.exports = { authMiddleware, adminMiddleware };