import validator from "validator"

export function validateUrl(req, res ,next)
{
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

        next();
}