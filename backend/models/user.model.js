import mongoose, { Schema } from "mongoose";

const userScheme = new Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  gender: {
    type: String,
    required: true,
    enum: ["male", "female", "other"]
  },
  profilePic: {
    type: String,
    default: "https://png.pngtree.com/png-vector/20190927/ourmid/pngtree-user-icon-symbol-design-user-icon-isolated-design-png-image_1746919.jpg"
  }
}, {
  timestamps: true
});

const User = mongoose.model("User", userScheme);

export default User;