import express from "express";
import dotenv from "dotenv";
import urlRoutes from "./routes/urlRoutes.js"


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

app.listen(PORT, () => {
    console.log(`✅ Server successfully running on http://localhost:${PORT}`);
});

console.log("App file executed");