import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

export async function registerUser(req, res) {
  try {
    const { name, email, password, userType, specialization, location, phone } = req.body;

    // check existing user
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists." });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const newUser = new userModel({
      fullName: name,
      email,
      password: hashedPassword,
      userType,
      specialization: userType === "doctor" ? specialization : "",
      location: userType === "doctor" ? location : "",
      phone: userType === "doctor" ? phone : "",
    });

    // save user to DB
    await newUser.save();

    // generate JWT token (use saved user’s ID)
    const token = jwt.sign(
      { id: newUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    // send success response
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: newUser._id,
        email: newUser.email,
        fullName: newUser.fullName,
        userType: newUser.userType,
      },
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

export async function loginUser(req,res){
    const {email,password}= req.body;

    const user= await userModel.findOne({email});

    if(!user){
        return res.status(400).json({
            message:"Invalid e-mail or Password"
        })
    }

    const isPassword= await bcrypt.compare(password,user.password);
    if(!isPassword){
        return res.status(401).json({message:"Inalid e-mail or Password."});
    }

     // generate JWT token (use saved user’s ID)
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    // send success response
    return res.status(201).json({
      message: "User LoggedIn successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
        userType: user.userType,
      },
    });

}

export async function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    })
}

export const getProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).select("-password");
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Failed to load profile" });
  }
};