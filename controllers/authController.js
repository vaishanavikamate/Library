const User = require("../models/User");


// Signup
exports.signup = async(req,res)=>{

    try{

        const {username,email,password,role}=req.body;


        if(!username || !email || !password){
            return res.status(400).json({
                message:"All fields are required"
            });
        }


        const existUser = await User.findOne({email});


        if(existUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }


        const user = await User.create({
            username,
            email,
            password,
            role
        });


        res.status(201).json({
            message:"User created successfully",
            user
        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};




// Login
exports.login = async(req,res)=>{

    try{

        const {email,password}=req.body;


        const user = await User.findOne({email});


        if(!user){
            return res.status(400).json({
                message:"User not found"
            });
        }


        if(user.password !== password){

            return res.status(400).json({
                message:"Invalid password"
            });

        }


        res.status(200).json({

            message:"Login successful",

            user

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};