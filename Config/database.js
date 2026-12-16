const mongoose = require("mongoose");

const connectDB = async () => {
    try{
        const database = mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB Connected");
    }catch(err){
        console.error("Problem with database server", err)
        process.exit(1)
    }
}

module.exports = connectDB;