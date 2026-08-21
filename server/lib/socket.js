import { Server } from "socket.io";

export const userSocketMap = {};
export let io;

const broadcastOnlineUsers = () => {
  if (!io) return;
  const onlineUsers = Object.keys(userSocketMap);
  io.emit("onlineUsers", onlineUsers);
};

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    if (userId) {
      userSocketMap[userId] = socket.id;
      broadcastOnlineUsers();
    }

    socket.on("disconnect", () => {
      const disconnectedUser = Object.entries(userSocketMap).find(
        ([, socketId]) => socketId === socket.id
      );
      if (disconnectedUser) {
        const [userId] = disconnectedUser;
        delete userSocketMap[userId];
        broadcastOnlineUsers();
      }
    });
  });

  return io;
};
