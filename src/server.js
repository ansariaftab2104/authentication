import app from "./app/app.js";

import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import { connectDB } from "./config/database.js";
await connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
