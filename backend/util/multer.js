const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "uploads",
        allowed_format: ["jpeg", "png", "jpg"]
    },
});

const uploads = multer({ storage });
module.exports = uploads;