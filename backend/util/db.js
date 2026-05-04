const mongoose = require('mongoose');


const connect = () => {
    mongoose.connect('mongodb://127.0.0.1:27017/taskManager').then(() => {
        console.log("Connected to the database Successfully");
    }).catch((err) => {
        console.log("Unable to connect to database" + err);
    })
}

module.exports = connect; 