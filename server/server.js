import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import { initSocket } from "./lib/socket.js";

//create Express app and HTTP server
const app = express();
const server = http.createServer(app);

//initialize socket.io
initSocket(server);

//Middleware setup
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cors());

//Routes setup
app.use("/api/status", (req, res) => res.send("Server is live"));
app.use('/api/auth', userRouter);
app.use("/api/messages", messageRouter);

//connect to mongoDB
await connectDB();
if(process.env.NODE_ENV!=="production"){
const PORT = process.env.PORT || 5000;

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Please stop the process using that port or set a different PORT.`);
  } else {
    console.error("Server error:", error);
  }
  process.exit(1);
});

server.listen(PORT, () => console.log("server is running on PORT:" + PORT));
}
//Export sever for vercel
export default server;

