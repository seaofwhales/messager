import { useState } from "react";
import ChatButton from "../components/ChatButton.jsx";
import Profile from "../components/Profile.jsx";
import Chat from "../components/Chat.jsx";
import { chats } from "../storage/chats_data.jsx";

function Chats({ user }) {
  const [activeChat, setActiveChat] = useState(null);

  return (
    <div className="container-fluid">
      <div id="chat" className="row shadow">
        <div id="menu" className="col-md-3 border bg-white rounded-start">
          <Profile user={user} />

          <div id="conversas" className="row">
            <div className="col-12 p-0 overflow-auto">
              <ul id="lista-conversas" className="list-group">
                {Object.entries(chats[user.login]).map(
                  ([friendLogin, chatData]) => (
                    <li
                      key={friendLogin}
                      className={`list-group-item p-3 ${
                        activeChat === friendLogin ? "active" : ""
                      }`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setActiveChat(friendLogin)}
                    >
                      <ChatButton
                        chatOwner={user}
                        chatMemberLogin={friendLogin}
                      />
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Передаём данные выбранного чата */}
        <Chat chatData={activeChat ? chats[user.login][activeChat] : null} />
      </div>
    </div>
  );
}

export default Chats;
