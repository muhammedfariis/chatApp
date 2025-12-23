import { useEffect, useState } from "react";
import socket from "../socket/socket";
import axios from "axios";
import "../assets/chat.css";

export default function ChatPage() {
  const userId = localStorage.getItem("userId");

  const [contacts, setContacts] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // 🔥 IMPORTANT: messages stored per user
  const [messagesMap, setMessagesMap] = useState({});
  const [text, setText] = useState("");

  // Messages for currently selected user
  const messages = selectedUser
    ? messagesMap[selectedUser._id] || []
    : [];

  /* =========================
     FETCH CONTACTS
  ========================== */
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/users")
      .then((res) => {
        setContacts(res.data.filter((u) => u._id !== userId));
      })
      .catch((err) => console.error(err));
  }, [userId]);

  /* =========================
     SOCKET SETUP
  ========================== */
  useEffect(() => {
    if (!userId) return;

    socket.emit("join", userId);

    socket.on("recieveMessage", (msg) => {
      const otherUser =
        msg.senderId === userId ? msg.recieverId : msg.senderId;

      setMessagesMap((prev) => ({
        ...prev,
        [otherUser]: [...(prev[otherUser] || []), msg]
      }));
    });

    return () => {
      socket.off("recieveMessage");
    };
  }, [userId]);

  /* =========================
     LOAD CHAT HISTORY (ONCE)
  ========================== */
  useEffect(() => {
    if (!selectedUser) return;

    // 🚀 Do not refetch if already loaded
    if (messagesMap[selectedUser._id]) return;

    axios
      .get("http://localhost:8000/api/message/get", {
        params: {
          senderId: userId,
          receiverId: selectedUser._id
        }
      })
      .then((res) => {
        setMessagesMap((prev) => ({
          ...prev,
          [selectedUser._id]: res.data || []
        }));
      })
      .catch(() => {
        setMessagesMap((prev) => ({
          ...prev,
          [selectedUser._id]: []
        }));
      });
  }, [selectedUser, userId, messagesMap]);

  /* =========================
     SEND MESSAGE
  ========================== */
  const sendMessage = () => {
    if (!text.trim() || !selectedUser) return;

    const msg = {
      senderId: userId,
      recieverId: selectedUser._id,
      text
    };

    socket.emit("sendMessege", msg);

    setMessagesMap((prev) => ({
      ...prev,
      [selectedUser._id]: [...(prev[selectedUser._id] || []), msg]
    }));

    setText("");
  };

  /* =========================
     ENTER KEY SEND
  ========================== */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-layout">
      {/* LEFT PANEL */}
      <div className="chat-list">
        {contacts.map((u) => (
          <div
            key={u._id}
            className={
              selectedUser?._id === u._id ? "contact active" : "contact"
            }
            onClick={() => setSelectedUser(u)}
          >
            {u.phone}
          </div>
        ))}
      </div>

      {/* RIGHT PANEL */}
      {selectedUser ? (
        <div className="chat-box">
          <div className="messages">
            {messages.map((m, i) => (
              <div
                key={i}
                className={m.senderId === userId ? "me" : "them"}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="input">
            <input
              type="text"
              placeholder="Type a message"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={sendMessage} disabled={!text.trim()}>
              Send
            </button>
          </div>
        </div>
      ) : (
        <div className="chat-box empty">
          <h3>Select a contact to start chatting</h3>
        </div>
      )}
    </div>
  );
}
