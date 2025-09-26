import React, { createContext, useState, useEffect } from "react";

export const MessageContext = createContext();

export const MessageProvider = ({ children }) => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("messages");
    return saved ? JSON.parse(saved) : [];
  });

  const sendMessage = (from, to, text) => {
    const newMessage = {
      id: Date.now(),
      from,
      to,
      text,
      timestamp: new Date().toLocaleString(),
    };
    const updated = [...messages, newMessage];
    setMessages(updated);
    localStorage.setItem("messages", JSON.stringify(updated));
  };

  return (
    <MessageContext.Provider value={{ messages, sendMessage }}>
      {children}
    </MessageContext.Provider>
  );
};
