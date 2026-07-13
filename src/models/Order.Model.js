import mongoose from "mongoose";
import { statusEnum as orderStatusEnum } from "../enums/order.enums.js";
const orderSchema = new mongoose.Schema(
  {
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    products: [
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
        },
    ],
    totalPrice: {
        type: Number,
        required: true,
        min: 0,
    },
    status: {
        type: String,
        enum: [orderStatusEnum.ACTIVE, orderStatusEnum.INACTIVE],
        default: orderStatusEnum.ACTIVE,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
  },
  { timestamps: true }
);
 export const OrderModel = mongoose.model("Order", orderSchema);