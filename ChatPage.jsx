import React, { useState } from "react";
import { useSelector } from "react-redux"; // To get the logged-in admin's ID
import ApplicantsTable from "./ApplicantsTable";
import ChatComponent from "./ChatComponent";

const ChatPage = () => {
  const [selectedApplicantId, setSelectedApplicantId] = useState(null);

  // Get the logged-in user (admin/recruiter) from Redux store
  const { user } = useSelector((state) => state.auth);
  const adminId = user?._id; // Dynamically get the admin's ID

  const openChat = (applicantId) => {
    setSelectedApplicantId(applicantId);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4">
      {/* Left Side: Applicants List */}
      <div className="w-full md:w-1/3">
        <h2 className="text-xl font-semibold mb-3">Applicants</h2>
        <ApplicantsTable openChat={openChat} />
      </div>

      {/* Right Side: Chat Window */}
      <div className="w-full md:w-2/3">
        <h2 className="text-xl font-semibold mb-3">Chat</h2>
        {selectedApplicantId ? (
          <ChatComponent senderId={adminId} receiverId={selectedApplicantId} />
        ) : (
          <p className="text-gray-500">Select an applicant to start chatting.</p>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
