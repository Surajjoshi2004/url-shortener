import { registerUser, loginUser } from "../services/authService.js";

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
        const { email, password } = req.body;

        const result = await loginUser(email, password);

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