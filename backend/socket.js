import { Server } from "socket.io";

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ["GET", "POST", "PUT", "DELETE"]
    }
  });

  io.on("connection", (socket) => {
    console.log("✅ New client connected:", socket.id);

    socket.on("disconnect", () => {
      console.log("❌ Client disconnected:", socket.id);
    });

    // Optional custom event example
    socket.on("joinRoom", (room) => {
      socket.join(room);
      console.log(`✅ Socket ${socket.id} joined room: ${room}`);
    });
  });

  return io;
};
