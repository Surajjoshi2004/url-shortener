import validator from "validator";
import { nanoid } from "nanoid";
import fs from "fs/promises";

export async function shorten(req, res) {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                error: "URL is required"
            });
        }

        if (url.trim() === "") {
            return res.status(400).json({
                error: "URL cannot be empty"
            });
        }

        if (!validator.isURL(url)) {
            return res.status(400).json({
                error: "Invalid URL"
            });
        }

        const text = await fs.readFile("urls.json", "utf-8");
        const urls = text.trim() === "" ? [] : JSON.parse(text);

        const check = urls.find(item => item.url === url);

        if (check) {
            return res.status(200).json({
                message: "URL already exists",
                data: check
            });
        }

        const shortCode = nanoid(6);

        urls.push({
            shortCode,
            url
        });

        await fs.writeFile("urls.json", JSON.stringify(urls, null, 2));

        return res.status(201).json({
            message: "URL shortened successfully",
            data: {
                shortCode,
                url
            }
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

export async function redirect (req, res)
{

    try{
    const {shortCode}= req.params
    
    const text = await fs.readFile("urls.json", "utf-8")
    const urls = text.trim() === "" ? []: JSON.parse(text) 

    const foundUrl = urls.find(item => item.shortCode === shortCode)

    //nothing found in javascript is like most of the time 
    if(!foundUrl)
    {
        return res.status(404).json({
            message: "Url not found"
        })
    }

    return res.redirect(foundUrl.url)
    }

    catch(err){

        console.log(err);

       return  res.status(500).json({
            message: "Unable to get the shortcode(Internal Server Error"
        })

    }

}


