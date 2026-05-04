const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const taskSchema = Schema({
    title: {
        type: String
    },
    desc: {
        type: String
    },
    status: {
        type: String,
        enum: ["Completed", "Pending"],
        default: "Pending"
    }
    ,
    created_at: {
        type: Date,
        default: Date.now
    }
});

const Task = mongoose.model("Task", taskSchema);
module.exports = Task; 