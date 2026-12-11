import express from "express";

import jwt from "jsonwebtoken";

const app = express();

app.use(express.json());

// 1.
import userModel from '../models/user.model.js'

app.get("/api", (req, res)  => {
  res.status(200).json({
    message: "Welcome to the authentication API.",
  });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;

  // 2. 
    const createUser = await userModel.create({
        name, email, password, 
    })

  const token = jwt.sign(

    // 3.
    {
      id: createUser._id
    },
    "15e2153e5bfa49aaa94ba76900d6ba440aa292d2954f54cf64501171fbf5146a",
  );
  res.status(200).json({
    message: "user created successfully",
    data: {
        // 4.
      user: {
        name,
        email,
        id: createUser._id,
      },
      token,
    },
  });
});

export default app;
