import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import axios from "axios";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Navbar from "./ui/shared/Navbar";
import { useTranslation } from "react-i18next";
import { Send, MessageCircle, Loader2, User, UserCheck, Clock } from "lucide-react";
import { format, isToday, isYesterday } from "date-fns";

const socket = io("http://localhost:8000", {
  transports: ["websocket"],
  reconnection: true,
});

const ChatComponent = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state) => state.auth);
  const senderId = user?._id;
  const { receiverId } = useParams();

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!senderId || !receiverId || senderId === receiverId) {
      setError(t("chat.errorInvalidUser"));
      return;
    }

    socket.emit("join", senderId);
    fetchMessages();

    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, [senderId, receiverId, t]);

  const fetchMessages = async () => {
    if (!senderId || !receiverId || senderId === receiverId) {
      setError(t("chat.errorInvalidUser"));
      return;
    }

    try {
      const response = await axios.get(`http://localhost:8000/api/v1/chat/${senderId}/${receiverId}`);
      setMessages(response.data.messages || []);
    } catch (error) {
      console.error("❌ Error fetching messages:", error);
      setError(t("chat.errorLoadMessages"));
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    if (!senderId || !receiverId || senderId === receiverId) return;

    const messageData = { senderId, receiverId, message: newMessage, createdAt: new Date().toISOString() };

    setIsSending(true);
    socket.emit("sendMessage", messageData);
    setMessages((prevMessages) => [...prevMessages, messageData]); // Add message with createdAt
    setNewMessage("");

    try {
      await axios.post("http://localhost:8000/api/v1/chat/send", messageData);
    } catch (error) {
      console.error("❌ Error sending message:", error.response?.data || error.message);
      setError(t("chat.errorSendMessage"));
    } finally {
      setIsSending(false);
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "Invalid Time"; // Fallback for missing timestamps
    return format(new Date(timestamp), "hh:mm a"); // Format time as "10:30 AM"
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "Unknown Date"; // Fallback for missing timestamps
    const date = new Date(timestamp);
    if (isToday(date)) return "Today";
    if (isYesterday(date)) return "Yesterday";
    return format(date, "MMMM dd, yyyy"); // Example: "April 15, 2025"
  };

  const groupMessagesByDate = (messages) => {
    return messages.reduce((groups, message) => {
      const date = message.createdAt ? format(new Date(message.createdAt), "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd");
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
      return groups;
    }, {});
  };

  const groupedMessages = groupMessagesByDate(messages);

  return (
    <div>
      <Navbar />

      <div className="flex flex-col h-screen bg-gradient-to-br from-[#F9FAFB] to-[#EAF4FF]">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-4 px-6 text-lg font-semibold flex items-center gap-3 shadow-md">
          <MessageCircle className="w-6 h-6 animate-pulse" />
          {t("chat.title")}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500 text-white py-2 px-4 text-center">
            {error}
          </div>
        )}

        {/* Messages Section */}
        <div className="flex-1 overflow-y-auto p-4">
          {Object.keys(groupedMessages).map((date, idx) => (
            <div key={idx}>
              {/* Date Divider */}
              <div className="text-center text-gray-500 text-sm my-4">
                <span className="bg-gray-100 px-3 py-1 rounded-full shadow-sm">{formatDate(date)}</span>
              </div>

              {/* Messages for the Date */}
              {groupedMessages[date].map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.senderId === senderId ? "items-end" : "items-start"} mb-4`}>
                  {/* Message Box */}
                  <div
                    className={`px-4 py-2 rounded-lg max-w-xs shadow-md ${
                      msg.senderId === senderId
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {msg.senderId === senderId ? (
                        <User className="w-4 h-4 text-white" />
                      ) : (
                        <UserCheck className="w-4 h-4 text-gray-800" />
                      )}
                      {msg.message}
                    </span>
                  </div>
                  {/* Time Below Message */}
                  <span className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                    <Clock className="w-4 h-4" />
                    {formatTime(msg.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Input Section */}
        <div className="bg-white flex p-4 border-t shadow-md">
          <input
            type="text"
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 text-gray-700 placeholder-gray-400 shadow-sm"
            placeholder={t("chat.placeholder")}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button
            onClick={sendMessage}
            className={`ml-2 p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300 flex items-center justify-center shadow-lg ${
              isSending ? "cursor-not-allowed opacity-70" : ""
            }`}
            disabled={isSending}
          >
            {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatComponent;