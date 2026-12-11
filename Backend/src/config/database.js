const mongoose = require("mongoose")

async function connectToDB() {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI

    if (!mongoUri) {
        throw new Error("MONGO_URI (or MONGODB_URI) is not configured in environment variables.")
    }

    await mongoose.connect(mongoUri)
    console.log("Connected to Database")
}

module.exports = connectToDB
