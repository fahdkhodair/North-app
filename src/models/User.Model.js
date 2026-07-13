import mongoose from "mongoose";
import {statusEnum} from "../enums/user.enums.js"
const userSchema = new mongoose.Schema(
  {
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
        required: true,
        unique: true,
    },
    confirmEmail: {
    type: Date,
    required: false,
    },
    confirmemailotp:{
    type:String,
    required:false
    },
    password: {
        type: String,
        required: true,
    },
    isAdmin: {
        type: Boolean,
        required: true,
        default: false,
    },
    status: {
        type: String,
        enum: [statusEnum.ACTIVE, statusEnum.INACTIVE],
        default: statusEnum.ACTIVE,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
        otp: {
        value: { type: String },
        attempt: { type: Number, default: 0 },
        expireAt: { type: Date }
    },
    otpcode: {
        type: String,
        required: false
    },
        verified: {
        type: Boolean,
        defaultValue: false
      }
  },
  { timestamps: true, toJSON: { virtuals: true },  toObject: { virtuals: true } }
  
);
userSchema.virtual("fullname").set(function (value) {
  const [firstName,lastName]=value?.trim().split(" ")||[];
  this.set({firstName,lastName});
}).get(function () {
    return `${this.firstName}  ${this.lastName}`;
});
export const UserModel = mongoose.model("User", userSchema);