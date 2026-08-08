import { registerUser } from "../services/authService";

export async function register(req,res,next)
{
        try{
            const user = await registerUser(req.body);

            res.status(201).json({
                success: true,
                message: "User registered successfully",
                data: user,
            });
        }
        catch(err)
        {
            next(err)
        }
}

export async function login(req,res,next)
{
    try{
        const result = await loginUser(req.body);

        res.status(200).json({
            success: true,
            message: "Login Successful",
            data: result
        });
    }

    catch(err){
        next(err)
    }
}