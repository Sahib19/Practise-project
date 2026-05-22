require("dotenv").config();

const express = require("express");
const app = express();
const port = 8080;
const cors = require("cors");
const connect = require('./util/db');
const Task = require('./Models/taskModel')
const User = require('./Models/userModel')
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const generaterToken = require("./util/generateToken")
const authMiddleWare = require("./util/authMiddleware");
const cookieParser = require("cookie-parser");
const Razorpay = require("razorpay");
const uploads = require("./util/multer.js");
app.use(cookieParser());


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true
}));

// connect with mongo db
connect();

//creating razorpay instance
const razorpay = new Razorpay({
    key_id: process.env.RAZOR_PAY_TEST_KEY,
    key_secret: process.env.RAZOR_PAY_TEST_SECRET
})

// razor pay create order route
app.post('/createOrder', async (req, res) => {
    try {

        const options = {
            amount: 500 * 100,
            currency: "INR",
            receipt: "receipt_order_1"
        };

        const order = await razorpay.orders.create(options);
        res.json(order);


    } catch (err) {
        console.log(err);
        res.status(500).send("Error while creating order");

    }
})
const crypto = require("crypto");

app.post("/verifyPayment", authMiddleWare, async (req, res) => {

    try {

        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        // generate signature
        const generated_signature = crypto
            .createHmac("sha256", process.env.RAZOR_PAY_TEST_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        // compare signatures
        if (generated_signature === razorpay_signature) {

            // payment verified
            const result = await User.findByIdAndUpdate(
                req.user.userId,
                { isPremium: true },
                { new: true }
            ).select('-pwd');

            res.status(200).json({
                success: true,
                message: "Payment Verified Successfully",
                user: result
            });

        } else {

            res.status(400).json({
                success: false,
                message: "Invalid Signature"
            });

        }

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

});


app.patch('/task/changeData/:id', authMiddleWare, async (req, res) => {
    try {
        let { status, _id } = req.body;
        let newStatus = status == "Completed" ? "Pending" : "Completed";
        console.log(newStatus);
        let result = await Task.findByIdAndUpdate(_id, { status: newStatus }, { runValidator: true });
        res.json(result);
    } catch (error) {
        console.log("Error while changing status");
        res.status(500).send("error while changing status");
    }
})

app.post('/formData', authMiddleWare, async (req, res) => {
    console.log(req.body);
    try {
        let task1 = new Task({
            ...req.body,
            user: req.user.userId
        });
        await task1.save();
        res.send("Data Saved ");
    } catch (err) {
        console.log("Some error Ocurred");
        res.status(500).send("Error While saving data");
    }
})

app.post('/signup', async (req, res) => {
    try {
        let { username, email, pwd } = req.body;
        if (!username || !email || !pwd) {
            return res.status(400).send("Enter all required fileds");
        }
        const exist = await User.findOne({
            $or: [{ username }, { email }]
        });
        if (exist) {
            console.log("User already Exist wiht this credentials");
            return res.status(400).send("Try again with differennt credentials");
        }

        const newUser = new User({
            username: username,
            email: email,
            pwd: pwd
        })

        await newUser.save();
        generaterToken(newUser, res);

        return res.status(201).send("User Saved Successsfully");
    } catch (err) {
        console.log(err);
        return res.status(500).send("Some Error Occured while Doing Signup");
    }
})

app.post('/login', async (req, res) => {
    try {
        let { email, pwd } = req.body;

        if (!email.trim() || !pwd.trim()) {
            return res.status(400).send("Every field is Required");
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).send("User not found");
        }

        let matchpwd = await bcrypt.compare(pwd, user.pwd);

        if (!matchpwd) {
            return res.status(400).send("Invalid Password");
        }

        generaterToken(user, res); // ✔ correct place

        return res.status(200).send("Successfully Login");

    } catch (err) {
        console.log(err);
        return res.status(500).send("Error while login");
    }
});

app.post('/logout', async (req, res) => {
    res.clearCookie("token");
    res.send("logout");
})

app.get('/currentUser', authMiddleWare, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-pwd');
        res.json(user);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching user");
    }
})

app.get('/getData', authMiddleWare, async (req, res) => {
    try {
        let tasks = await Task.find({ user: req.user.userId }).populate("user");
        res.json(tasks);
    } catch (err) {
        console.log(err);
        res.status(500).send("error While Sending the data");
    }
})

app.delete('/getData/:id', authMiddleWare, async (req, res) => {
    let { id } = req.params;
    try {
        let deletedTask = await Task.findByIdAndDelete(id);
        console.log("Task deletd");
        res.send("deletion sucessfully");
    } catch (err) {
        res.status(500).send("Error While deleting the task");
    }
})

app.post('/upload', uploads.single("image"), (req, res) => {
    console.log(req);
    // req.file.path --> yaha url aa jaega image ka 
})



app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
})