import Url from "../models/url.js"
import { nanoid } from "nanoid";

export async function getAllUrls() {
    return Url.find();  //gives all the urls
}

//we don't need to save any file
// export async function saveAllUrls(urls) {
//     await fs.writeFile(
//         "urls.json",
//         JSON.stringify(urls, null, 2)
//     );
// }

export async function createShortUrl(url) {
   
    const check  = await Url.findOne({url})  //compares and gives the output

    if (check) {
        return {
            alreadyExists: true,
            data: check
        };
    }

    const shortCode = nanoid(6);

    const newUrl = {
        shortCode,
        url
    };

    
    return {
        alreadyExists: false,
        data: newUrl
    };
}

export async function getAndIcrementClicks(shortCode) {

    // const urls = await getAllUrls();
    // return urls.find(item => item.shortCode === shortCode) || null;

    return Url.findOneAndUpdate(
        {shortCode},
        {
            $inc:{
                clicks :1
            }
        },
        {
            new : true  //telling what should mongoose show like if not 
                        //not new by default shows old value else shows 
                        //new value
        }

    )
}

export async function getAnalyticsByShortCode(shortCode){
            return Url.findOne({shortCode}).select("shortCode url clicks createdAt")
}