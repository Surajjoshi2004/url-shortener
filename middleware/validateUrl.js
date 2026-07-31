import validator from "validator"
import { success } from "zod";

const urlSchema = z.object({
    url: z.string().url("Please enter valid url")
});


export function validateUrl(req,res,next)
{
    const result = urlSchema.safeParse(req.body);

    if(!result.sucess)
    {
        return res.status(400).json({
            success:false,
            error: result.error.issues,
        });
    }

    result.body = result.data
    next()
}
// export function validateUrl(req, res ,next)
// {

// /* ---------- Old validator package implementation ----------
//     //  const { url } = req.body;

//     //     if (!url) {
//     //         return res.status(400).json({
//     //             error: "URL is required"
//     //         });
//     //     }

//     //     if (url.trim() === "") {
//     //         return res.status(400).json({
//     //             error: "URL cannot be empty"
//     //         });
//     //     }

//     //     if (!validator.isURL(url)) {
//     //         return res.status(400).json({
//     //             error: "Invalid URL"
//     //         });
//     //     }

//         next();
