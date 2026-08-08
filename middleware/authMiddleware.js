import jwt from "jsonwebtoken"

import User from "../models/user.js"

export async function protect(req, res,next )
{
    try{
        const authHeader = req.headers.authorization;

        if(!authHeader)
        {
            throw new Error("No token provided")
        }

        const [bearer, token] = authHeader.split(" ");

        if(bearer != "Bearer")
        {
            throw new Error("Invalid token format")
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET );

        const user = await User.findById(decoded.userId);

        if(!user)
        {
            throw new Error("User not found")
        }

        req.user = user;

        next();
    }

    catch(err)
    {
        next(err)
    }
}