// 4.
import app from "./app/app.js"

// 6.
import dns from "dns"
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// 7.
import { connectDB } from "./config/database.js"
await connectDB()

// 5.
app.listen(3000, ()=>{
    console.log("Server is running on port 3000")
})