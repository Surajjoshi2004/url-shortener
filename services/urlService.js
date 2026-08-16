import Url from "../models/url.js"
import { nanoid } from "nanoid";

import redis from "../config/redis.js";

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

export async function createShortUrl(url, userId) {
   
    const check  = await Url.findOne({url})  //compares and gives the output

    if (check) {
        return {
            alreadyExists: true,
            data: check
        };
    }

    const shortCode = nanoid(6);

    const newUrl = await Url.create({
        shortCode,
        url,
        userId
    });

    
    return {
        alreadyExists: false,
        data: newUrl
    };
}

export async function getAndIcrementClicks(shortCode) {

    // const urls = await getAllUrls();
    // return urls.find(item => item.shortCode === shortCode) || null;

    const cachedUrl = await getUrlFromCache(shortCode);

    if(cachedUrl)
    {
        console.log("Redis HIT");

        const updatedUrl = await Url.findOneAndUpdate(
            {shortCode},
            {
                $inc:{
                clicks:1
            }
        },
        {
            new: true
        } 
    )

    return {
        ...updatedUrl.toObject(),
        url: cachedUrl

    }
    }

    console.log("Redis MISS");

    const updatedUrl = await Url.findOneAndUpdate(
        {shortCode}, 
        {
            $inc: {
                clicks: 1
            }
        },
        {
            new : true
        }
    );

    if(updatedUrl)
    {
        await cacheUrl(shortCode,updatedUrl.url)
    }

    return updatedUrl



    
}

export async function getAnalyticsByShortCode(shortCode){
            return Url.findOne({shortCode}).select("shortCode url clicks createdAt")
}

export async function getUrlFromCache(shortCode){
    return redis.get(shortCode);
}


export async function cacheUrl(shortCode, url)
{
    await redis.set(shortCode,url, {
        EX: 3600
    });
}

export async function updateUrl(shortCode, userId, newUrl)
{
    const updatedUrl = await Url.findOneAndUpdate({
        shortCode, 
        user: userId
    },
    {
        $set: {
            url :newUrl
        }
    },
    {
        new : true
    }
);

    if(updatedUrl){
        await cacheUrl(shortCode, newUrl)
    }

    return updatedurl
}