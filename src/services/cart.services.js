import {CartModel } from "../models/index.js";
import {asyncHandler,successResponse,errorResponse} from "../utils/index.js";
export const addToCart = asyncHandler(async(req,res)=>{
    const userId = req.user.id;
    const {productId,quantity} = req.body;
    let cart = await CartModel.findOne({user: userId });
    if(!cart){
        cart = await CartModel.create({  
            user: userId,
         items: [
        {
            product: productId,
            quantity
        }
    ]});
    }
    else{
        const productIndex = cart.items.findIndex(p => p.product.toString() === productId);
        if(productIndex > -1){
            cart.items[productIndex].quantity += quantity;
        }
        else{
            cart.items.push({product: productId, quantity});
        }
    }
   const newcart= await cart.save();
    return successResponse({res,status:200,data:{cart:newcart}});
})
export const getCart = asyncHandler(async(req,res)=>{
    const userId = req.user.id;
    const cart = await CartModel.findOne({user: userId}).populate('items.product');
    if(!cart){
        return errorResponse({res,status:404,message:'Cart not found'});
    }
    return successResponse({res,status:200,data:{cart}});
})