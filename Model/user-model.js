const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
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

    password: {
        type: String,
        required: true,
    },
    gender: {
        type: String,
        required: true
    },

    phoneNumber: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },
},
    { timestamp: true }
)

module.exports = mongoose.model("Users", userSchema)