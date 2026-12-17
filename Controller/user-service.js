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

        const phoneExist = await User.findone({phoneNumber})
        if(phoneExist){
            return res.status(400).send({
                message: `${phoneNumber.slice(0, 3) + "*".repeat(phoneNumber.length - 5) + phoneNumber.slice(-2)} already exists try a different number or login`
            })
        }
        //hash password
        const hashedPassword = await bcrypt.hash(password, 5)


        // creates user
        const user = new User({ username, email, password: hashedPassword, gender, phoneNumber, location })
        await user.save();
         res.status(201).send({
            message: "User created",
            timestamp: true
        })

        const loginUser = async (req, res) => {
            try{
            const {username, email, password} = req.body
            const user = await User.findone({username, email})
            if(!user){
                res.status(400).send({
                    message: "user doesn't exist"
                })
            }

            const matches = await bcrypt.compare(password, user.password)
            if(!matches){
                res.status(400).json({
                    message: "Password Doesn't match"
                })
            }

           return res.status(201).send({
                message: "Login Successfully",
                user,
                timestamp: true
            })
        }catch(error){
            return res.status(500).json({
                message: "Server not responding"
            })
        }
        }

    } catch (err) {
        console.log("Database not responding");

    }


}

module.exports = {
    registerUser
}