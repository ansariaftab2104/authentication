// Creating model and schema ->

// 1. 
import mongoose from "mongoose";

// 2.
const userSchema = new mongoose.Schema({
  name: {
    required: true,
    type: String,
  },
  email: {
    required: true,
    type: String,
  },
  password: {
    require: true,
    type: String,
  },
});


// 3. model for userSchema ->
const model = mongoose.model("users", userSchema)