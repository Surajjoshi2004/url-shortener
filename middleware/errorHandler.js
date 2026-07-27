export function errorHandler(err, req, res, next)
{
    console.log(err);

    return res.send.status(500).json({
        message: "Internal Server Error"
    })
}