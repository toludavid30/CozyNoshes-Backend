const mongoose = require("mongoose");
const env = require("dotenv");

env.config();

const mongoDBUri = process.env.MongoDB_URI;

const connectDB = async () =>{
    console.log("connecting to DB");

    try {
        const connected = await mongoose.connect(mongodbUri)
        if (connected){
            console.log('Mongodb connected');   
        }
    } catch (error) {
        console.log(error)
    }   
}

module.exports = connectDB;