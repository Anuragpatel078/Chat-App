import { Server } from "socket.io";

export const userSocketMap = {};
export let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
    },
  });
  return io;
};
