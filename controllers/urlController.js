import { createShortUrl, getAndIcrementClicks, getAnalyticsByShortCode,updateUrl } from "../services/urlService.js";

export async function shorten(req, res) {
    try {
        const { url } = req.body;

        const result = await createShortUrl(url,req.user._id);

        if (result.alreadyExists) {
            return res.status(200).json({
                message: "URL already exists",
                data: result.data
            });
        }

        return res.status(201).json({
            message: "URL shortened successfully",
            data: result.data
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

export async function redirect(req, res) {
    try {
        const { shortCode } = req.params;

        const foundUrl = await getAndIcrementClicks(shortCode);

        if (!foundUrl) {
            return res.status(404).json({
                message: "URL not found"
            });
        }

        return res.redirect(foundUrl.url);

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

export async function getAnalytics(req,res,next)
{
    try{

        const {shortCode} = req.params
        const url = await getAnalyticsByShortCode(shortCode);

        if(!url)
        {
            return res.status(404).json({
                message: "url not found"
            })
        }

        return res.status(200).json({message: "Analytics fetched successfully",
            data: url
        })


    }
    catch(err)
    {

        next(err)
    }
}

export async function update(req, res ,next)
{
    try {
        const {shortCode} = req.params;
        const {url} = req.body;

        const updatedUrl  = await updateUrl(
            shortCode, 
            req.user._id, 
            url 
        );

        if(!updatedUrl)
        {
            return res.status(404).json({
                message: "URL not found"
            })
        }


        return res.status(200).json({
            messgage: "URL updated successfully",
            data: updatedUrl
        })
    }

    catch(err)
    {
        next(err);
    }
}
