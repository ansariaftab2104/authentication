// 1.
import express from "express";

// 9.
import jwt from "jsonwebtoken";

// 2.
const app = express();

// 7.
app.use(express.json());

// 6.
app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the authentication API.",
  });
});

// 8. Create register api ->
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;

  /**
   * Database
   */

  const token = jwt.sign(
    {
      email,
      name,
      // _id
    },
    "15e2153e5bfa49aaa94ba76900d6ba440aa292d2954f54cf64501171fbf5146a",
  );
  res.status(200).json({
    message: "user created successfully",
    data: {
      user: {
        name,
        email,
      },
      token,
    },
  });
});

// 3.
export default app;
