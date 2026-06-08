const User=require("../models/User");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");

exports.register=async (req,res)=>{
    try
    {
        const {name,email,password}=req.body;
        const us=await User.findOne({email});
        if (us)
            return res.status(400).json({message:"email already exists"});
        const hashpass=await bcrypt.hash(password,10);
        const user=await User.create({
            name,
            email,
            password:hashpass
        })
        res.status(201).json({message:"user created"});
    }
    catch(error)
    {
        return res.status(500).json({message:"server error"});
    }
}

exports.login=async (req,res)=>{
    try
    {
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if (!user) return res.status(400).json({message:"email does not exist"});
        const comp=await bcrypt.compare(password,user.password);
        if (!comp) return res.status(400).json({message:"invalid password"});
        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"},
        );
        res.cookie("token",token,{
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        res.status(200).json({
            message:"Login success",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })

    }
    catch(error){
        return res.status(500).json({message:"server error"});
    }
}

exports.logout=(req,res)=>{
    res.cookie("token", "", {
        httpOnly: true,
        sameSite: "strict",
        secure: false,
        expires: new Date(0)
    });
    res.json({message:"logout successful"});
}

exports.getMe = (req, res) => {
  res.json({ user: req.user });
};