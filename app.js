import express from "express"
import dotenv from "dotenv"

dotenv.config();
const app = express();

const PORT = process.env.PORT || 5000;


app.get("/", (req, res)=>{
    res.status(200).json({
        message: `Server running succcessfully on ${PORT}`
    })
})

app.listen(PORT, ()=>{
    console.log(`Server successfully running on http://localhost:${PORT}`)
});