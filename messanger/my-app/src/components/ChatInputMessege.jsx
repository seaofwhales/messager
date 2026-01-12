import React, { useState } from "react";

function ChatInputMessage({ onSendMessage }) {
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };

  const handleSendMessage = () => {
    if (message.trim() !== "") {
      onSendMessage(message);   // передаём сообщение в Chat.jsx
      setMessage("");           // очищаем поле
    } else {
      console.log("Сообщение не может быть пустым");
    }
  };

  return (
    <div id="campo_mensagem" className="p-0 bg-white border-top">
      <div className="input-group p-2">
        <input
          type="text"
          className="form-control border border-secondary p-4"
          placeholder="Message"
          aria-label="Message"
          aria-describedby="button-addon2"
          value={message}
          onChange={handleInputChange}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()} // отправка по Enter
        />
        <button
          className="px-5 btn btn-outline-secondary"
          type="button"
          id="button-send"
          onClick={handleSendMessage}
        >
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
}

export default ChatInputMessage;
