import mongoose from "mongoose";

import dotenv from "dotenv";

dotenv.config();

async function connectDB()
{
    
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Mongoose connected Successfully")


}


export default connectDB