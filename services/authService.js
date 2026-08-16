import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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

export async function loginUser(email, password)
{
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
        token,
    };
}