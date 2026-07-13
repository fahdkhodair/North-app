import mongoose from 'mongoose';
const categorySchema = new mongoose.Schema(
  {
    name: {
        type: String,
        required: true,
        unique: true,
    },
    description: {
        type: String,
        required: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    },
    { timestamps: true }
);
export const CategoryModel = mongoose.model("Category", categorySchema);