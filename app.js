import express from "express";
import dotenv from "dotenv";
import urlRoutes from "./routes/urlRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import { errorHandler } from "./middlewares/errorHandler.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res)=>{
    res.status(200).json({
        message: `URL shortener api running`
    })
})

app.use("/",urlRoutes)

app.use("/",authRoutes)

app.use(errorHandler)

async function startserver()
{
    try{
        await connectDB();

        app.listen(PORT, () => {
        console.log(`✅ Server successfully running on http://localhost:${PORT}`);
        })
    }
    catch(err)
    {
        console.error("Failed to start the server");
        console.error(err);
    }
}

startserver();

console.log("App file executed");