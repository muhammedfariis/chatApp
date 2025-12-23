import "../assets/chat.css"

export default function ChatWindow({ messages, userId }) {
  return (
    <div className="chat-window">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={msg.senderId === userId ? "msg own" : "msg"}
        >
          {msg.text}
        </div>
      ))}
    </div>
  );
}
