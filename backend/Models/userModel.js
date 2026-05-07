const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true

    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    pwd: {
        type: String,
        required: true,
    },
    isPremium: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

userSchema.pre("save", async function () {
    if (!this.isModified("pwd")) return;

    this.pwd = await bcrypt.hash(this.pwd, 10);
});

const User = mongoose.model("User", userSchema);
module.exports = User;