const jwt = require("jsonwebtoken");

const verifytoken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "No token. Please login." });
    }

    try {
        const decoded = jwt.verify(token, "SECRET_KEY");
        req.user = decoded; 
        next();
    } catch (err) {
        return res.status(403).json({ message: "Invalid or expired token." });
    }
  
};

module.exports = verifytoken;