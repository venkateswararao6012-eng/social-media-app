import React, { createContext, useEffect, useRef } from "react";
import { io } from "socket.io-client";

export const SocketContext = createContext(null);

export const SocketProvider = ({ children, user }) => {
  const socketRef = useRef(null);

  useEffect(() => {
    // Connect only when user is present
    if (!user) return;

    // change URL to your server location
    socketRef.current = io("http://localhost:4000", {
      reconnectionAttempts: 3,
      transports: ["websocket"],
    });

    socketRef.current.on("connect", () => {
      // join a personal room named by username
      socketRef.current.emit("join", user.name);
    });

    // cleanup on unmount / logout
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [user]);

  return (
    <SocketContext.Provider value={socketRef.current}>
      {children}
    </SocketContext.Provider>
  );
};
