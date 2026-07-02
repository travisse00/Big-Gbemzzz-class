const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            // CHECK IF USER EXISTS AND ROLE IS IN ALLOWED ROLES
            if (!allowedRoles.includes(req.user.role)) {
                res.status(403).json({ message: "Access denied, insufficient permissions" })
            } else {
                next()
            }
        } catch (error) {
            res.status(401).json({ message: "Unauthorized Access" })
        }  
    }
}
module.exports = roleMiddleware;