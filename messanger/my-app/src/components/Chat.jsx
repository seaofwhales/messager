import React, { useEffect, useState } from "react";
import Message from "./Messege";
import ChatTopBar from "./ChatTopBar";
import ChatInputMessage from "./ChatInputMessege.jsx";

function Chat({ chatData }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (chatData?.messages) {
      setMessages(chatData.messages);
    } else {
      setMessages([]);
    }
  }, [chatData]);

  const handleNewMessage = (messageText) => {
    const newMessage = {
      text: messageText,
      sender: "owner pickme",
      time: new Date().toLocaleTimeString().slice(0, 5),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  useEffect(() => {
    const chatArea = document.getElementById("chat-area");
    if (chatArea) {
      chatArea.scrollTop = chatArea.scrollHeight;
    }
  }, [messages]);

  if (!chatData) {
    return (
      <div className="col-md-9 d-flex align-items-center justify-content-center bg-white border">
        <p className="text-muted">Выберите чат</p>
      </div>
    );
  }

  return (
    <div id="talk" className="col-md-9 border bg-white rounded-end px-0 mx-0">
      <ChatTopBar data={chatData} />
      <div
        id="chat-area"
        className="chat-area overflow-auto bg-white p-3"
        style={{ height: "calc(100vh - 140px)" }}
      >
        {messages.map((message, index) => (
          <Message
            key={index}
            text={message.text}
            sender={message.sender}
            time={message.time}
          />
        ))}
      </div>
      <ChatInputMessage onSendMessage={handleNewMessage} />
    </div>
  );
}

export default Chat;
