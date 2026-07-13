import {ProductModel} from '../models/index.js'
import {asyncHandler,successResponse,errorResponse} from '../utils/index.js'
export const createProduct = asyncHandler(async(req,res)=>{
    const {name,description,price,category,stock,image} = req.body;
    const productExists = await ProductModel.findOne({name});
    if(productExists){
        return errorResponse({res,status:400,message:'Product already exists'});
    }
    const product = await ProductModel.create({
        name,
        description,
        price,
        category,
        stock,
        image: req.file ? req.file.path : null
    });
    return successResponse({res,status:201,data:{product}});
})
export const getAllProducts = asyncHandler(async(req,res)=>{
    const products = await ProductModel.find();
    return successResponse({res,status:200,data:{products}});
})
export const getProductById = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const product = await ProductModel.findById(id);
    if(!product){
        return errorResponse({res,status:404,message:'Product not found'});
    }
    return successResponse({res,status:200,data:{product}});
})
export const updateProduct = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const {name,description,price,category,stock} = req.body;
    const product = await ProductModel.findById(id);
    if(!product){
        return errorResponse({res,status:404,message:'Product not found'});
    }
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;
    product.stock = stock || product.stock;
    await product.save();
    return successResponse({res,status:200,data:{product}});
})
export const deleteProduct = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const product = await ProductModel.findById(id);
    if(!product){
        return errorResponse({res,status:404,message:'Product not found'});
    }
    const deletedProduct = await product.deleteOne();
    return successResponse({res,status:200,data:{deletedProduct},message:'Product deleted successfully'});
})
export const getProductsByCategory = asyncHandler(async(req,res)=>{
    const {category} = req.params;
    const products = await ProductModel.find({category});
    if(products.length
    === 0){
        return errorResponse({res,status:404,message:'No products found in this category'});
    }
    return successResponse({res,status:200,data:{products}});
})

