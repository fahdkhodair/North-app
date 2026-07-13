import {OrderModel} from "../models/index.js";
import {asyncHandler,successResponse,errorResponse} from "../utils/index.js";
export const createOrder = asyncHandler(async(req,res)=>{
    const {user,products,totalPrice} = req.body;
    const order = await OrderModel.create({
        user,
        products,
        totalPrice
    });
    return successResponse({res,status:201,data:{order}});
})
export const getAllOrders = asyncHandler(async(req,res)=>{
    const orders = await OrderModel.find().populate('user').populate('products.product');
    return successResponse({res,status:200,data:{orders}});
})
export const getOrderById = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const order = await OrderModel.findById(id).populate('user').populate('products.product');
    if(!order){
        return errorResponse({res,status:404,message:'Order not found'});
    }
    return successResponse({res,status:200,data:{order}});
})
export const updateOrder = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const {user,products,totalPrice} = req.body;
    const order = await OrderModel.findById(id);
    if(!order){
        return errorResponse({res,status:404,message:'Order not found'});
    }
    order.user = user || order.user;
    order.products = products || order.products;
    order.totalPrice = totalPrice || order.totalPrice;
    const updatedOrder = await order.save();
    return successResponse({res,status:200,data:{updatedOrder}});
})
export const deleteOrder = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const order = await OrderModel.findById(id);
    if(!order){
        return errorResponse({res,status:404,message:'Order not found'});
    }
    const deletedOrder = await order.deleteOne();
    return successResponse({res,status:200,data:{deletedOrder},message:'Order deleted successfully'});
})