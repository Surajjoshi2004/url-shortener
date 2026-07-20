import express from "express";
import dotenv from "dotenv";
import validator from "validator";
import {nanoid} from "nanoid"; //named function for nanoid

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res)=>{
    res.status(200).json({
        message: `URL shortener api running`
    })
})

app.post('/shorten', (req,res)=>{

    const { url } = req.body;

   //check if url field exists
    if(!url)
    {
        return res.status(400).json({
            error: "URL is required"
        })
    }

    //Check if url only contains empty spaces

    if(url.trim() === "")
    {
        return res.status(400).json({
            error: "URL cannot  be empty"
        });
    }

    //validator packaged used for the valid https server
   if(!validator.isURL(url))
   {
        return res.status(200).json({
            error: "Invalid URL"
        });
   }

   const shortCode = nanoid(6)  //unique short id for the replacement


    console.log("received url: ", url )

    res.status(200).json({
        message: "Received successfully",
        data: {
            url
        }
    });
})


app.listen(PORT, () => {
    console.log(`✅ Server successfully running on http://localhost:${PORT}`);
});

console.log("App file executed");