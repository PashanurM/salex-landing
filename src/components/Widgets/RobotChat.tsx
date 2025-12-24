'use client';

import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client";
import { Client, IMessage } from "@stomp/stompjs";
import axios from "axios";
import { Mic, Send, X, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import ReactMarkdown from "react-markdown";
import { useChatStore, Message } from "../../stores/chatStore";
import { axoisUrl } from "@/lib/api/axios";

interface RobotChatProps {
  reverse?: boolean;
  token?: string;
  onClose?: () => void;
  queuedMessage?: string | null;
  onMessageSent?: () => void;
}

export default function RobotChat({
  reverse = false,
  token,
  onClose,
  queuedMessage = null,
  onMessageSent,
}: RobotChatProps) {
  const client = useRef<Client | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const pendingQueuedRef = useRef<string | null>(null);

  const [connected, setConnected] = useState(false);
  const [messageContent, setMessageContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [receiverId, setReceiverId] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Zustand store for messages
  const { messages, setMessages, addMessage, clearMessages } = useChatStore();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [messageContent]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  // Initialize chat
  useEffect(() => {
    connect();
    return () => {
      disconnect();
    };
  }, []);

  // Token handling
  useEffect(() => {
    const localToken = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    if (!localToken) {
      axios
        .get(`${axoisUrl}/selnaz`)
        .then((res) => {
          const t = res.data.token;
          if (typeof window !== 'undefined') {
            localStorage.setItem("token", t);
            window.location.reload();
          }
        })
        .catch((err) => {
          console.error("Token alınmadı:", err);
        });
    }
  }, []);

  const parseJwt = (tkn: string) => {
    try {
      return JSON.parse(atob(tkn.split(".")[1]));
    } catch (e) {
      return null;
    }
  };

  const BASE_URL = `${axoisUrl}/selnaz`;

  const connect = () => {
    const localToken = token || (typeof window !== 'undefined' ? localStorage.getItem("token") : null);
    if (!localToken) {
      console.log("Token tapılmadı!");
      return;
    }

    const payload = parseJwt(localToken);
    const recId = payload?.sub;
    if (!recId) {
      console.log("receiverId token-dən tapılmadı!");
      return;
    }

    setReceiverId(recId);

    const sock = new SockJS(`${BASE_URL}/ws/chat?token=${localToken}`);
    client.current = new Client({
      webSocketFactory: () => sock,
      connectHeaders: {
        token: `Bearer ${localToken}`,
        Authorization: `Bearer ${localToken}`,
      },
      onConnect: () => {
        setConnected(true);
        if (pendingQueuedRef.current && pendingQueuedRef.current.trim()) {
          sendMessageWithText(pendingQueuedRef.current);
          pendingQueuedRef.current = null;
        }
        
        client.current?.subscribe("/user/queue/chat", (msg: IMessage) => {
          let content: any;
          
          if (msg.binaryBody) {
            // Handle binary body
            const binaryArray = new Uint8Array(msg.binaryBody);
            const decoder = new TextDecoder("utf-8");
            const decoded = decoder.decode(binaryArray);
            content = JSON.parse(decoded);
          } else {
            content = JSON.parse(msg.body);
          }

          if (content.typing !== undefined) {
            setIsTyping(content.typing);
            return;
          }

          const selnazMessage: Message = {
            id: uuidv4(),
            text: content.message,
            timestamp: new Date(),
            sender: "bot",
          };

          addMessage(selnazMessage);
          setLoading(false);
          setIsTyping(false);
          onMessageSent?.();
        });
      },
      onDisconnect: () => {
        setConnected(false);
        console.log("WebSocket bağlantısı qapandı.");
      },
      onStompError: (frame) => {
        console.error("STOMP Xətası:", frame.headers["message"]);
      },
    });

    client.current.activate();
  };

  const disconnect = () => {
    client.current?.deactivate();
    setConnected(false);
  };

  const sendMessageWithText = (text: string) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return;

    const localToken = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    if (client.current && connected && localToken && receiverId) {
      const newMessage: Message = {
        id: uuidv4(),
        text: trimmed,
        timestamp: new Date(),
        sender: "user",
      };
      
      addMessage(newMessage);
      setLoading(true);
      setIsTyping(false);
      
      client.current.publish({
        destination: "/chat/send",
        headers: { token: `Bearer ${localToken}` },
        body: JSON.stringify({
          message: trimmed,
          receiverId: receiverId,
        }),
      });
    } else {
      console.log("Göndərmək mümkün olmadı.");
    }
  };

  const sendMessage = () => {
    sendMessageWithText(messageContent);
    setMessageContent("");
  };

  useEffect(() => {
    if (!queuedMessage) return;
    if (connected) {
      sendMessageWithText(queuedMessage);
    } else {
      pendingQueuedRef.current = queuedMessage;
    }
  }, [queuedMessage, connected]);

  const formatDate = (timestamp: Date) => {
    return timestamp.toLocaleDateString("az-AZ");
  };

  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString("az-AZ", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const groupedMessages = messages.reduce((acc: Record<string, Message[]>, msg) => {
    const date = formatDate(msg.timestamp);
    if (!acc[date]) acc[date] = [];
    acc[date].push(msg);
    return acc;
  }, {});

  const TypingIndicator = () => (
    <div className="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  );

  const handleClearMessages = () => {
    if (!showConfirm) {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000);
      return;
    }
    
    clearMessages();
    setShowConfirm(false);
  };


  return (
    <>
      <style jsx global>{`
        .chat-container {
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .chat-container.reverse {
          flex-direction: column-reverse;
        }

        .chat-header {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 20px 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
        }

        .chat-title {
          display: flex;
          flex-direction: column;
        }

        .header-actions {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .clear-button {
          background: none;
          border: none;
          cursor: pointer;
          color: #4a5568;
          padding: 8px;
          border-radius: 20px;
          transition: all 0.2s ease;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: auto;
        }

        .clear-button:hover {
          background: rgba(0, 0, 0, 0.05);
          color: #f56565;
        }

        .clear-button.confirm {
          color: #f56565;
          font-weight: bold;
        }

        .close-button {
          background: none;
          border: none;
          cursor: pointer;
          color: #4a5568;
          padding: 8px;
          border-radius: 50%;
          transition: all 0.2s ease;
        }

        .close-button:hover {
          background: rgba(0, 0, 0, 0.05);
          color: #2d3748;
        }

        .connection-status {
          font-size: 14px;
          margin-top: 4px;
          font-weight: 500;
        }

        .connection-status.connected {
          color: #48bb78;
        }

        .connection-status.disconnected {
          color: #f56565;
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
        }

        .messages {
          padding: 5px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          min-height: min-content;
        }

        .date-separator {
          text-align: center;
          color: #718096;
          font-size: 14px;
          font-weight: 500;
          margin: 20px 0 10px;
          position: relative;
        }

        .date-separator::before,
        .date-separator::after {
          content: "";
          position: absolute;
          top: 50%;
          width: 30%;
          height: 1px;
          background: linear-gradient(to right, transparent, #e2e8f0, transparent);
        }

        .date-separator::before {
          left: 0;
        }

        .date-separator::after {
          right: 0;
        }

        .message-item {
          display: flex;
          margin-bottom: 12px;
        }

        .message-item.selnaz {
          justify-content: flex-start;
        }

        .message-item.user {
          justify-content: flex-end;
        }

        .message-bubble {
          max-width: 75%;
          padding: 16px 20px;
          border-radius: 20px;
          position: relative;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(10px);
        }

        .message-item.selnaz .message-bubble {
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          border-bottom-left-radius: 8px;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .message-item.user .message-bubble {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-bottom-right-radius: 8px;
        }

        .sender-name {
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 8px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .message-content {
          line-height: 1.5;
          font-size: 15px;
        }

        .message-content p {
          margin: 0;
        }

        .message-content pre {
          background: rgba(0, 0, 0, 0.05);
          padding: 12px;
          border-radius: 8px;
          overflow-x: auto;
          margin: 8px 0;
        }

        .message-content code {
          background: rgba(0, 0, 0, 0.05);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 14px;
        }

        .message-time {
          font-size: 12px;
          opacity: 0.7;
          margin-top: 8px;
          text-align: right;
        }

        .message-item.selnaz .message-time {
          text-align: left;
        }

        .typing-indicator {
          display: flex;
          gap: 4px;
          align-items: center;
          padding: 4px 0;
        }

        .typing-indicator span {
          width: 8px;
          height: 8px;
          background: #667eea;
          border-radius: 50%;
          animation: bounce 1.4s infinite ease-in-out;
        }

        .typing-indicator span:nth-child(1) {
          animation-delay: -0.32s;
        }

        .typing-indicator span:nth-child(2) {
          animation-delay: -0.16s;
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }

        .input-container {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 20px 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .input-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          border-radius: 25px;
          padding: 3px 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .input-wrapper:focus-within {
          border-color: #667eea;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
        }

        .message-input {
          flex: 1;
          border: none;
          outline: none;
          resize: none;
          font-size: 15px;
          line-height: 1.5;
          font-family: inherit;
          background: transparent;
          min-height: 24px;
          max-height: 120px;
          overflow-y: auto;
        }

        .message-input::placeholder {
          color: #a0aec0;
        }

        .message-input:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .input-actions {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .action-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
          background: #f7fafc;
          color: #4a5568;
        }

        .action-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .action-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .mic-button:hover:not(:disabled) {
          background: #e2e8f0;
        }

        .send-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .send-button:hover:not(:disabled) {
          background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
        }

        .send-button.disabled,
        .send-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          background: linear-gradient(135deg, #a0aec0 0%, #718096 100%);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .chat-container {
            height: 100vh;
            max-height: none;
            border-radius: 0;
            margin: 0;
          }
          .chat-header {
            padding: 16px 20px;
          }
          .messages {
            padding: 16px 20px;
          }
          .message-bubble {
            max-width: 85%;
            padding: 12px 16px;
          }
          .input-container {
            padding: 16px 20px;
          }
          .input-wrapper {
            padding: 10px 14px;
          }
          .action-button {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 480px) {
          .message-bubble {
            max-width: 90%;
            padding: 10px 14px;
          }
          .chat-header {
            padding: 12px 16px;
          }
          .messages {
            padding: 12px 16px;
          }
          .input-container {
            padding: 12px 16px;
          }
        }

        /* Custom scrollbar */
        .messages-container::-webkit-scrollbar {
          width: 6px;
        }
        .messages-container::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
        }
        .messages-container::-webkit-scrollbar-thumb {
          background: rgba(102, 126, 234, 0.3);
          border-radius: 3px;
        }
        .messages-container::-webkit-scrollbar-thumb:hover {
          background: rgba(102, 126, 234, 0.5);
        }
      `}</style>

      <div className={`chat-container ${reverse ? "reverse" : ""}`}>
        <div className="chat-header">
          <div className="chat-title">
            <div
              className={`connection-status ${
                connected ? "connected" : "disconnected"
              }`}
            >
              {connected ? "ONLINE" : "OFFLINE"}
            </div>
          </div>
          <div className="header-actions">
            <button
              className={`action-button clear-button ${
                showConfirm ? "confirm" : ""
              }`}
              onClick={handleClearMessages}
              aria-label={showConfirm ? "Təsdiqlə" : "Bütün mesajları sil"}
              title={showConfirm ? "Təsdiqlə" : "Bütün mesajları sil"}
            >
              {showConfirm ? "Təsdiqlə?" : <Trash2 size={20} />}
            </button>
            {onClose && (
              <button
                className="close-button"
                onClick={onClose}
                aria-label="Söhbəti bağla"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

         <div className="messages-container" ref={messagesContainerRef}>
            <div className="messages">
              {Object.keys(groupedMessages).map((date) => (
                <div key={date}>
                  <div className="date-separator">
                    {date === new Date().toLocaleDateString("az-AZ")
                      ? "Bu gün"
                      : date}
                  </div>
                  {groupedMessages[date].map((msg) => (
                    <div
                      key={msg.id}
                      className={`message-item ${
                        msg.sender === "bot" ? "selnaz" : "user"
                      }`}
                    >
                      <div className="message-bubble">
                        {msg.sender === "bot" && (
                          <div className="sender-name">Selnaz</div>
                        )}
                        <div className="message-content">
                          <ReactMarkdown>{msg.text}</ReactMarkdown>
                        </div>
                        <div className="message-time">
                          {formatTime(msg.timestamp)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

            {loading && (
              <div className="message-item selnaz">
                <div className="message-bubble">
                  <div className="sender-name">Selnaz</div>
                  <TypingIndicator />
                </div>
              </div>
            )}

            {isTyping && !loading && (
              <div className="message-item selnaz">
                <div className="message-bubble">
                  <div className="sender-name">Selnaz</div>
                  <TypingIndicator />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="input-container">
          <div className="input-wrapper">
            <textarea
              ref={textareaRef}
              placeholder="Selnaza mesaj yaz..."
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows={1}
              className="message-input"
              disabled={!connected || loading}
            />
            <div className="input-actions">
              <button
                className="action-button mic-button"
                type="button"
                aria-label="Səsli mesaj"
              >
                <Mic size={20} />
              </button>
              <button
                className={`action-button send-button ${loading ? "disabled" : ""}`}
                onClick={sendMessage}
                disabled={loading || !connected || !messageContent.trim()}
                type="button"
                aria-label="Mesajı göndər"
                title={loading ? "Cavab gözlənilir..." : "Mesajı göndər"}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}