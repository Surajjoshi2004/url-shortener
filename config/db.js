import mongoose from "mongoose";

async function connectDB()
{
    try{
        await mongoose.connect("mongodb://127.0.0.1")

        console.log("Mongoose connected Successfully")
    }

    catch(err)
    {
        console.log("Error connecting to database")
        console.error(err);
        process.exit(1);
    }
}


export default connectDB