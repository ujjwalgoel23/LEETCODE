const redisClient = require("../config/redis");
const Submission = require("../models/submission");
const User=require("../models/user");
const validate= require("../utils/validator");
const bcrypt=require('bcrypt');
const jwt=require("jsonwebtoken")


const register= async(req,res)=>{
    try{
        //validate the data
        validate(req.body);

        const {firstName,emailId,password}=req.body;

        req.body.password= await bcrypt.hash(password,10);
        req.body.role='user';

        const user= await User.create(req.body);

       const token= jwt.sign({_id:user._id, emailId:emailId,role:'user'},process.env.JWT_KEY,{expiresIn:3600});

       const reply={
            firstName:user.firstName,
            _id: user._id,
            emailId:user.emailId
        }
       res.cookie('token',token,{expiresIn:"1h"}); 
       res.status(200).json({
            user:reply,
            message:"Register Successfully"
        });

    }
    catch(err){
        res.status(400).send("ERROR : "+err);
    }

}

const login=async(req,res)=>{
    try{
        const {emailId,password}=req.body;
        if(!emailId || !password)
            throw new Error("INVALID CREDENTIALS");

        const user=await User.findOne({emailId});
        const match= bcrypt.compare(password,user.password);
 
        if(!match){
            throw new Error ("INVALID CREDENTIALS")
        }
        const reply={
            firstName:user.firstName,
            _id: user._id,
            emailId:user.emailId
        }

        const token= jwt.sign({_id:user._id, emailId:emailId, role:user.role},process.env.JWT_KEY,{expiresIn:3600});
        res.cookie('token',token,{expiresIn:"1h"});
        res.status(201).json({
            user:reply,
            message:"Login Successfully"
        });

    }
    catch(err){
        res.status(401).send("ERROR : "+err)

    }
}

const logout=async(req,res)=>{
    try{
        const {token}=req.cookies;
        //token blocklist me add kr denge redis meh till the expiry times
        //cookies ko clear kr denge   

        const payload=jwt.decode(token);
        
        await redisClient.set(`token:${token}`,'blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);

        res.cookie("token",null,{expires:new Date(Date.now())});
        res.send("LOGGED OUT SUCCESSFULLY");

    }
    catch(err){
        res.status(503).send("ERROR : "+err);
    }

}

const adminRegister=async(req,res)=>{
      try{
        //validate the data
        validate(req.body);

        const {firstName,emailId,password}=req.body;

        req.body.password= await bcrypt.hash(password,10);
        

        const user= await User.create(req.body);

       const token= jwt.sign({_id:user._id, emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn:3600});
       res.cookie('token',token,{expiresIn:"1h"}); 
       res.status(201).send("user Registered Successfully ");

    }
    catch(err){
        res.status(400).send("ERROR : "+err);
    }

}

const deleteProfile= async (req,res)=>{

    try{
        const userId= req.result._id;
        //delete from userSchema
      await  User.findByIdAndDelete(userId);

      //delete from submissionschema
      // await Submission.deleteMany({userId}); OR
      

       res.status(200).send("delete successfully");

    }
    catch(err){
        res.status(500).send("Internal Server Error");

    }
}

module.exports={register,login,logout,adminRegister,deleteProfile};