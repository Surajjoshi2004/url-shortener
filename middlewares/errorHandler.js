export function errorHandler(err, req, res, next)
{
    console.log(err);

    const clientErrors = {
        "No token provided": 401,
        "Invalid token format": 401,
        "User not found": 401,
        "Invalid credentials": 401,
        "User already existing": 409
    };

    const statusCode = clientErrors[err.message]
        ?? (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError" ? 401 : 500);

    return res.status(statusCode).json({
        message: statusCode === 500 ? "Internal Server Error" : err.message
    })
}
