'use client'
import React, { useContext, useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx"
import { IoIosSend } from "react-icons/io"
import { BsChatDotsFill } from "react-icons/bs"
import { SocketContext } from '../SocketProvider'
import { SnitchContext } from '../ContextApi/Context'

export default function LiveChat({getChat,setChat }) {
  const {socket,socketId} = useContext(SocketContext)
  const { setLoginToken, getLoginToken } = useContext(SnitchContext)
  const [message, setMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! Welcome to support. How can we help you?"
    }
  ])

  const placeholders = [
    "Type your message...",
    "How can I help you?",
    "We will contact you...",
  ]

  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    if (message) return

    const interval = setInterval(() => {
      setAnimate(false)

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % placeholders.length)
        setAnimate(true)
      }, 300)

    }, 2500)

    return () => clearInterval(interval)
  }, [message])

  const sendMessage = () => {
    if (!message.trim()) return

    setChatMessages((prev) => [
      ...prev,
      { sender: "user", text: message }
    ])

    setMessage("")

    // fake support reply
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Thank you! Our support team will contact you shortly."
        },
        {
          sender: "bot",
          text: "What issue you have?"
        }
      ])
    }, 1000)
  }

  /* auto writing */

  const text = "Live Support"
const [displayText, setDisplayText] = useState("")
const [indexs, setIndexs] = useState(0)

useEffect(() => {
  if (indexs < text.length) {
    const timeout = setTimeout(() => {
      setDisplayText((prev) => prev + text[indexs])
      setIndexs(indexs + 1)
    }, 150)

    return () => clearTimeout(timeout)
  } else {
    setTimeout(() => {
      setDisplayText("")
      setIndexs(0)
    }, 1000)
  }
}, [indexs])



const [onlineUsers, setOnlineUsers] = useState([]);

useEffect(() => {

  if (!socket) return;

  socket.on("online-users", (users) => {

    console.log("Online Users:", users);

    setOnlineUsers(users);

  });

  return () => {
    socket.off("online-users");
  };

}, [socket]);

// Logged-in user ko online register karo
useEffect(() => {

  if (!socket || !socketId) return;

  const userId = localStorage.getItem("userId");

  if (userId) {
    socket.emit("user-online", userId);
  }

}, [socket, socketId]);

// Test ke liye
const [lastSeen, setLastSeen] = useState(new Date());

useEffect(() => {
  if (socket === '') {
    setLastSeen(new Date());
  }
}, [socket]);

const formatLastSeen = (date) => {
  if (!date) return "";

  const today = new Date();

  const isToday =
    date.toDateString() === today.toDateString();

  if (isToday) {
    return `today at ${date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })}`;
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  }) + ` at ${date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })}`;
};


  /* closed */

  return (
    <div className="fixed top-0 right-5 z-[9999] w-[95%] sm:w-[400px] h-[530px] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#218807] to-[#077a09] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full">
            <BsChatDotsFill className="text-xl" />
          </div>
          <div>
         
  <h2 className="text-[20px] font-semibold text-white">
    {displayText}
    <span className="animate-pulse">|</span>
  </h2>

            <p className="text-xs opacity-80 ">Typically replies instantly</p>
            <p className="text-xs text-gray-400">
            {
  socket && getLoginToken
    ? "🟢 Online"
    : `⚫ Offline • Last seen ${formatLastSeen(lastSeen)}`
}
</p>
          </div>
        </div>

        <button type='button'
          onClick={()=>setChat(!getChat)}
          className="p-2 rounded-full hover:bg-white/20 cursor-pointer transition"
        >
          <RxCross1 className="text-lg" />
        </button>
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-[#f8f9fc] space-y-3">

        {chatMessages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 rounded-xl text-sm shadow-sm ${
                msg.sender === "user"
                  ? "bg-[#106705] text-white rounded-br-xs"
                  : "bg-white text-gray-800 rounded-bl-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-solid border-[#ccc] bg-white">
        <div className="flex items-end gap-3 border border-solid border-[#ccc] bg-gray-100 rounded-2xl px-3 py-2">

          <div className="relative flex-1 ">
            <textarea
              rows={1}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder=""
              className="w-full bg-transparent resize-none outline-none text-sm py-2 max-h-[100px]"
            />

            {!message && (
              <span
                className={`absolute left-0 top-2 text-sm text-gray-400 pointer-events-none transition-all duration-500 ${
                  animate
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                {placeholders[index]}
              </span>
            )}
          </div>

          {/* Clear */}
          {message && (
            <button
              onClick={() => setMessage("")}
              className="text-gray-500 relative hover:text-black"
            >
              <RxCross1  className='absolute top-[-30px] right-0 cursor-pointer'/>
            </button>
          )}

          {/* Send */}
          <button
            onClick={sendMessage}
            className="bg-[#10630f] hover:bg-[#326633] text-white p-3 rounded-full shadow-lg transition active:scale-95"
          >
            <IoIosSend className="text-xl" />
          </button>
        </div>
      </div>
    </div>
  )
}