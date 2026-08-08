import User from "../models/User.js";
import bcrypt from "bycrpt";

export async function registerUser(userData)
{
    const {name, email, password} = userData;

    const existingUser = await User.findOne({email});
    
    if(existingUser)
    {
        throw new Error("User already existing")
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const user = await User.create({
        name, 
        email,
        password: hashedPassword,
    })

    return user;


}

export async function loginUser(email,password)
{

}