import {CategoryModel} from "../models/index.js";
import {asyncHandler,successResponse,errorResponse} from "../utils/index.js";
export const createCategory = asyncHandler(async(req,res)=>{
    console.log(req.body);
    console.log(Array.isArray(req.body));
    const names = req.body.map(item => item.name);
    const existing = await CategoryModel.find({
        name: { $in: names }
    });
    if (existing.length) {
        return errorResponse({
            res,
            status: 400,
            message: "Some categories already exist"
        });
    }

    const categories = await CategoryModel.insertMany(req.body);

    return successResponse({
        res,
        status: 201,
        data: { categories }
    });
})
export const getAllCategories = asyncHandler(async(req,res)=>{
    const categories = await CategoryModel.find();
    return successResponse({res,status:200,data:{categories}});
})
export const getCategoryById = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const category = await CategoryModel.findById(id);
    if(!category){
        return errorResponse({res,status:404,message:'Category not found'});
    }   
    return successResponse({res,status:200,data:{category}});
})
export const updateCategory = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const {name,description} = req.body;
    const category = await CategoryModel.findById(id);
    if(!category){
        return errorResponse({res,status:404,message:'Category not found'});
    }
    category.name = name || category.name;
    category.description = description || category.description;
    const updatedCategory = await category.save();
    return successResponse({res,status:200,data:{updatedCategory}});
})
export const deleteCategory = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const category = await CategoryModel.findById(id);
    if(!category){
        return errorResponse({res,status:404,message:'Category not found'});
    }
    const deletedCategory = await category.deleteOne();
    return successResponse({res,status:200,data:{deletedCategory},message:'Category deleted successfully'});
})
