import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { MessageContext } from "../context/MessageContext";
import Navbar from "../components/Navbar";
import "./Messages.css";

const Messages = () => {
  const { user } = useContext(AuthContext);
  const { messages, sendMessage } = useContext(MessageContext);

  const [recipient, setRecipient] = useState("");
  const [text, setText] = useState("");

  // Show only messages involving logged-in user
  const userMessages = messages.filter(
    (msg) => msg.from === user?.name || msg.to === user?.name
  );

  const handleSend = (e) => {
    e.preventDefault();
    if (!recipient || !text.trim()) return;
    sendMessage(user.name, recipient, text);
    setText("");
  };

  return (
    <div>
      <Navbar />
      <div className="messages-container">
        <h2>Messages</h2>

        <div className="chat-box">
          {userMessages.length > 0 ? (
            userMessages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${
                  msg.from === user?.name ? "sent" : "received"
                }`}
              >
                <p>
                  <strong>{msg.from}:</strong> {msg.text}
                </p>
                <span className="time">{msg.timestamp}</span>
              </div>
            ))
          ) : (
            <p>No messages yet.</p>
          )}
        </div>

        <form className="send-form" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Recipient username"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Messages;
