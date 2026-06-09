'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState
} from "react";

import { io } from "socket.io-client";

export const SocketContext = createContext();

export const useSocket = () =>
  useContext(SocketContext);

export default function SocketProvider({
  children
}) {

  const socketRef = useRef(null);

  const [socket, setSocket] =
    useState('');

  const [socketId, setSocketId] =
    useState("");

  useEffect(() => {

    if (!socketRef.current) {

      socketRef.current = io(
        "http://192.168.43.201:4444",
        {
          transports: ["websocket"],
          reconnection: true,
          reconnectionAttempts: 10,
          reconnectionDelay: 2000,
          timeout: 5000,
          autoConnect: true,
        }
      );

      const socketInstance =
        socketRef.current;

      socketInstance.on(
        "connect",
        () => {

          console.log(
            "✅ User Connect:",
            socketInstance.id
          );

          setSocketId(
            
            socketInstance.id
          );
        },
        setSocket(socketInstance.id)
      );

      socketInstance.on(
        "disconnect",
        (reason) => {

          console.log(
            "⚠️ Socket Disconnected:",
            reason
          );
        }
      );

      socketInstance.on(
        "connect_error",
        (err) => {

          console.log(
            "❌ Socket Error:",
            err.message
          );
        }
      );

      setSocket(socketInstance);
    }

  }, []);

  return (
    <SocketContext.Provider
      value={{
        socket,
        socketId,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}