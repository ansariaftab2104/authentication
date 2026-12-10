// 1.
import mongoose from "mongoose";

//2.
const userSchema = new mongoose.Schema({
  name: {
    require: true,
    type: String,
  },
  email: {
    require: true,
    type: String,
  },
  password: {
    require: true,
    type: String,
  },
});

// 3.
const userModel = mongoose.model("user", userSchema);

// 4.
export default userModel;
