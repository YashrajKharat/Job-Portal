import express from "express";
import http from "http";
import { Server } from "socket.io";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js"; // Database connection
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import chatRoute from "./routes/chatRoute.route.js"; // Chat route
import attendanceRoute from "./routes/attendance.route.js";

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Your frontend URL
    credentials: true,
  },
});

// Connect to Database
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/chat", chatRoute);
app.use("/api/v1/applications", applicationRoute);
app.use("/api/v1/attendance", attendanceRoute);


// Store online users using Map
const onlineUsers = new Map();

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  socket.on("join", (userId) => {
    onlineUsers.set(userId, socket.id);
    console.log(`🔵 User ${userId} joined with socket ID: ${socket.id}`);
  });

  socket.on("sendMessage", (data) => {
    const { senderId, receiverId, message } = data;
    console.log("📩 Received message data:", data); // Add this line

    const receiverSocket = onlineUsers.get(receiverId);
    
    if (receiverSocket) {
        console.log(`📤 Sending message to ${receiverId} (Socket: ${receiverSocket})`);
        io.to(receiverSocket).emit("receiveMessage", { senderId, message });
        console.log(`✅ Message sent successfully to user ${receiverId}`);
    } else {
        console.log(`❌ Receiver ${receiverId} is offline or not connected.`);
    }
});


  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
      }
    }
  });
});

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`🚀 Server running at port ${PORT}`);
});
