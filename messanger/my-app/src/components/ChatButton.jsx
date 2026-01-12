import { chats } from "../storage/chats_data.jsx";

function ChatButton({ chatOwner, chatMemberLogin, onOpenChat }) {
  const chatData = chats?.[chatOwner.login]?.[chatMemberLogin] ?? null;
  if (!chatData) return null;

  return (
    <div
      className="row align-items-center chat-button px-2 py-2 border-bottom"
      style={{ cursor: "pointer" }}
      onClick={() => onOpenChat(chatData)}
    >
      <div className="col-3">
        <img
          src={chatData.friendAvatar}
          alt={chatData.friendName}
          className="img-fluid rounded-circle border"
        />
      </div>

      <div className="col-7">
        <p className="fw-bold m-0">{chatData.friendName}</p>
        <p className="text-truncate text-muted m-0">
          {chatData.lastMessage ? chatData.lastMessage.text : ""}
        </p>
      </div>

      <div className="col-2 text-end">
        <small className="text-muted">
          {chatData.lastMessage ? chatData.lastMessage.time : ""}
        </small>
      </div>
    </div>
  );
}

export default ChatButton;
