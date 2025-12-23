import msg from "../models/msg.js";

// getting the messege 
export const getMessege = async (req, res) => {
  try {
    const { senderId, receiverId } = req.query;

    const chats = await msg.find({
      $or: [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId }
      ]
    }).sort({ createdAt: 1 });

    if (!chats.length) {
      return res.status(200).json([]);
    }

    return res.json(chats);

  } catch (err) {
    return res.status(500).json({
      messege: "INTERNAL SERVER ERROR - 500",
      err
    });
  }
};


export const sendMessege = async (req, res) => {
  try {
    const { senderId, receiverId, text } = req.body;

    if (!senderId || !receiverId || !text) {
      return res.status(400).json({ messege: "All fields required" });
    }

    const chat = await msg.create({
      senderId,
      receiverId,
      text
    });

    return res.status(201).json(chat);

  } catch (err) {
    return res.status(500).json({
      messege: "INTERNAL SERVER ERROR - 500",
      err
    });
  }
};
