const jwt = require("jsonwebtoken");

const generaterToken = (user, res) => {
    const token = jwt.sign(
        { userId: user._id },
        "secretKey",
        { expiresIn: "1d" }
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000
    });
}

module.exports = generaterToken;

