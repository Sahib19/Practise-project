const jwt = require("jsonwebtoken");

const authMiddleWare = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(400).send("Token not Exist");
    }

    try {
        const decoded = jwt.verify(token, "secretKey");
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(400).send("Invalid Token - login again");
    }
}

module.exports = authMiddleWare;