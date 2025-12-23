const onlineUsers = new Map();

export default function chatSocket(io) {
  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    socket.on("join", (userId) => {
      onlineUsers.set(userId, socket.id);
      console.log("Online users:", onlineUsers);
    });

    socket.on("sendMessege", (data) => {
      const receiverSocketId = onlineUsers.get(data.recieverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("recieveMessage", data);
      }
    });

    socket.on("disconnect", () => {
      for (const [key, value] of onlineUsers.entries()) {
        if (value === socket.id) {
          onlineUsers.delete(key);
        }
      }
    });
  });
}
