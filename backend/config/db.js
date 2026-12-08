
const mongoose = require("mongoose")
const db = process.env.MONGO_URI;

const connectDB = async () => {
    try {
        mongoose.set("strictQuery", true);

        await mongoose.connect(db, {
            usenewUrlParser: true,
        })

        console.log("MongoDB is connected");
        
    } catch (err) {
        console.log(err.message)
        process.exit(1);
    }
}

module.exports = connectDB;
