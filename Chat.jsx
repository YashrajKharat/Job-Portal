import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";
import { Send, MessageCircle, Loader2, User, UserCheck } from "lucide-react";
import { format } from "date-fns"; // For formatting the time

const socket = io("http://localhost:8000");

const Chat = ({ user, selectedRecruiter }) => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        if (user && selectedRecruiter) {
            socket.emit("join", user._id);
            fetchMessages();
            // helli
        }

        socket.on("receiveMessage", (message) => {
            setMessages((prev) => [...prev, message]);
        });

        return () => {
            socket.off("receiveMessage");
        };
    }, [user, selectedRecruiter]);

    const fetchMessages = async () => {
        try {
            const response = await axios.get(`http://localhost:8000/api/v1/chat/${user._id}/${selectedRecruiter._id}`);
            if (Array.isArray(response.data)) {
                setMessages(response.data);
            } else {
                console.error("Unexpected response format:", response.data);
                setMessages([]);
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
            setMessages([]);
        }
    };

    const sendMessage = async () => {
        if (!newMessage.trim()) return;

        const messageData = {
            senderId: user._id,
            receiverId: selectedRecruiter._id,
            message: newMessage,
        };

        setIsSending(true);
        socket.emit("sendMessage", messageData);
        setMessages([...messages, { ...messageData, createdAt: new Date().toISOString() }]); // Add createdAt locally
        setNewMessage("");

        try {
            await axios.post("/api/chat/send", messageData);
        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setIsSending(false);
        }
    };

    const formatTime = (timestamp) => {
        return format(new Date(timestamp), "hh:mm a"); // Format time as "10:30 AM"
    };

    return (
        <div className="chat-box bg-gradient-to-br from-[#F0F4FF] to-[#EAF2FF] shadow-xl rounded-lg p-6 max-w-lg mx-auto">
            {/* Chat Header */}
            <h3 className="text-2xl font-semibold text-gray-900 flex items-center gap-3 mb-6">
                <MessageCircle className="w-7 h-7 text-indigo-500 animate-pulse" />
                Chat with{" "}
                <span className="text-indigo-600 font-bold flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-indigo-600" />
                    {selectedRecruiter.name}
                </span>
            </h3>

            {/* Messages Section */}
            <div className="messages flex flex-col gap-4 mb-6 max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-indigo-100">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`p-3 rounded-lg text-sm font-medium shadow-md transition-all duration-300 ${
                            msg.senderId === user._id
                                ? "bg-indigo-500 text-white self-end animate-slide-in-right"
                                : "bg-indigo-100 text-indigo-900 self-start animate-slide-in-left"
                        }`}
                    >
                        <span className="flex items-center gap-2">
                            {msg.senderId === user._id ? (
                                <User className="w-4 h-4 text-white" />
                            ) : (
                                <UserCheck className="w-4 h-4 text-indigo-900" />
                            )}
                            {msg.message}
                        </span>
                        <span className="text-xs text-gray-400 mt-1 block text-right">
                            {formatTime(msg.createdAt)}
                        </span>
                    </div>
                ))}
            </div>

            {/* Input Section */}
            <div className="flex items-center gap-3">
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1 p-3 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 text-indigo-900 placeholder-indigo-400 shadow-sm"
                />
                <button
                    onClick={sendMessage}
                    className={`p-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all duration-300 flex items-center justify-center shadow-lg ${
                        isSending ? "cursor-not-allowed opacity-70" : ""
                    }`}
                    disabled={isSending}
                >
                    {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                </button>
            </div>
        </div>
    );
};

export default Chat;