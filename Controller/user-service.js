const mongoose = require("mongoose")
const User = require("../Model/user-model")


const registerUser = async (req, res) => {
    try {
        const { username, email, password, gender, phoneNumber, location } = req.body
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                message: "User exists already"
            });
        }

        //hash password
        const hashedPassword = await bcrypt.hash(password, 10)


        // creates user
        const user = new User({ username, email, password, gender, phoneNumber, location })
    } catch (err) {
        console.log("Database not responding");

    }


}

module.exports = {
    registerUser
}