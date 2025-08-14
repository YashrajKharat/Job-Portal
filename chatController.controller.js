import Chat from "../models/chatModel.model.js";

// Send Message
export const sendMessage = async (req, res) => {
  try {
    const { senderId, receiverId, message } = req.body;

    const newMessage = new Chat({ senderId, receiverId, message });
    await newMessage.save();

    console.log("✅ Message Sent:", newMessage);

    res.status(201).json({ success: true, message: newMessage });
  } catch (error) {
    console.error("❌ Send Message Error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Messages between two users
export const getMessages = async (req, res) => {
  try {
    const { senderId, receiverId } = req.params;

    const messages = await Chat.find({
      $or: [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId },
      ],
    })
      .sort({ createdAt: 1 }) // ✅ Ensures messages are in the right order
      .lean();

    console.log("📩 Messages Fetched:", messages.length);

    res.status(200).json({ success: true, messages });
  } catch (error) {
    console.error("❌ Get Messages Error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};
