import {UserModel} from '../models/index.js'
import {asyncHandler,successResponse,errorResponse,generateToken,createHash,generateEncryption,CreateOtp,compareHash,sendEmail} from '../utils/index.js'
export const signup =asyncHandler(async(req,res)=>{
    const {fullname,phone,email,password} = req.body;
    const userExists = await UserModel.findOne({email});
    if(userExists){
        return res.errorResponse({res,status:400,message:'User already exists'});
    }
    const hashpassword = await createHash({plaintext:String(password)});
    const encryptionphone = await generateEncryption(String(phone));
    const otpcode = CreateOtp({ alphabet: "012345",
    size: 6});
    const user = await UserModel.create({
        fullname,
        phone: encryptionphone,
        email,
        password: hashpassword,
        otp:{
            value: otpcode,
            attempt: 3,
            expireAt: Date.now() + 2 * 60 * 1000
        }
    });
    return successResponse({res,status:201,data:{user}});
})
export const login = asyncHandler(async(req,res)=>{
    const {email,password} = req.body;
    const user = await UserModel.findOne({email});
    if(!user){
        return res.errorResponse({res,status:404,message:'User not found'});
    }
    const isMatch = await compareHash({plaintext:String(password),hashValue:user.password});
    if(!isMatch){
        return res.errorResponse({res,status:400,message:'Invalid credentials'});
    }
    const accessToken = generateToken({id:user._id,secret:process.env.JWT_SECRET,expiresIn:process.env.Access_token_expiresIn});
    const refreshToken = generateToken({id:user._id,secret:process.env.JWT_SECRET,expiresIn:process.env.Refresh_token_expiresIn});
    return successResponse({res,status:200,data:{accessToken,refreshToken},message:'Login successful'});
})
export const verifyOtp = asyncHandler(async(req,res)=>{
    const {email,otp} = req.body;
    const user = await UserModel.findOne({email});
    if(!user){
        return res.errorResponse({res,status:404,message:'User not found'});
    }
    if(user.otp.value !== otp){
        user.otp.attempt -= 1;
        await user.save();
        return res.errorResponse({res,status:400,message:'Invalid OTP'});
    }
    user.otp = null;
    await user.save();
    return successResponse({res,status:200,message:'OTP verified successfully',data:{user}});
})
export const forgotPassword = asyncHandler(async(req,res)=>{
    const {email} = req.body;
    const user = await UserModel.findOne({email});
    if(!user){
        return res.errorResponse({res,status:404,message:'User not found'});
    }
    const otpcode = CreateOtp({ alphabet: "012345",
    size: 6});
    user.otp = {
        value: otpcode,
        attempt: 3,
        expireAt: Date.now() + 2 * 60 * 1000
    }
    const savedUser = await user.save();
    const data=await sendEmail({to:email,subject:'Forgot Password OTP',text:`Your OTP is ${otpcode}`});
    return successResponse({res,status:200,message:'OTP sent to email',data:{user:savedUser}});
})
