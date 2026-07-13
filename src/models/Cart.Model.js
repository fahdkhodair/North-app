import mongoose from "mongoose";
import {cartStatusEnum} from "../enums/index.js"
const cartSchema = new mongoose.Schema(
  {
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    items: [
        {   
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            quantity: {
                type: Number,
                required: true,
                min: 1,
            },
        }
    ],
    totalPrice: {
        type: Number,
        required: true,
        default: 0,
    },
    status: {
        type: String,
        enum: [cartStatusEnum.ACTIVE, cartStatusEnum.INACTIVE],
        default: cartStatusEnum.ACTIVE,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
  },
    { timestamps: true }
);
export const CartModel = mongoose.model("Cart", cartSchema);