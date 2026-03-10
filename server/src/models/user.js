

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["employee", "manager"],
      required: true,
    },
    department: {
      type: String,
      default: "",
    },
    leaveBalance: {
      vacation: {
        type: Number,
        default: 12,
      },
      sick: {
        type: Number,
        default: 8,
      },
      casual: {
        type: Number,
        default: 10,
      },
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;