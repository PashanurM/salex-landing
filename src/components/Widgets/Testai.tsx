'use client';

import { useState } from 'react';

const Testai = () => {
  const [messages, setMessages] = useState<Array<{text: string, sender: 'user' | 'selnaz'}>>([]);
  const [input, setInput] = useState('');

  return (
    <>
      <style jsx global>{`
        .chat-container {
          width: 100%;
          max-width: 600px;
          margin: 40px auto;
          background: #f0f0f0;
          border-radius: 8px;
          padding: 16px;
          font-family: sans-serif;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .messages {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 400px;
          overflow-y: auto;
          padding-right: 10px;
        }
        
        .message-item {
          display: flex;
        }
        
        .message-item.selnaz {
          justify-content: flex-start;
          margin: 0.4rem 0;
        }
        
        .message-item.selnaz .message-bubble {
          background: #efeeee;
          color: #333;
          padding: 10px 14px;
          border-radius: 16px 16px 16px 4px;
          max-width: 75%;
          font-size: 15px;
          line-height: 1.4;
          white-space: pre-wrap;
        }
        
        @media (max-width: 768px) {
          .message-item.selnaz .message-bubble {
            max-width: 100%;
          }
        }
        
        .message-item.selnaz .message-bubble .sender-name {
          display: block;
          font-weight: bold;
          margin-bottom: 4px;
          color: #0b93f6;
        }
        
        .message-item.user {
          justify-content: flex-end;
        }
        
        .message-item.user .message-bubble {
          background: #dcf8c6;
          color: #333;
          padding: 10px 14px;
          border-radius: 16px 16px 4px 16px;
          max-width: 75%;
          font-size: 15px;
          line-height: 1.4;
          white-space: pre-wrap;
        }
        
        .input-box {
          display: flex;
          gap: 8px;
        }
        
        .input-box input {
          flex: 1;
          padding: 10px 12px;
          font-size: 15px;
          border: 1px solid #ccc;
          border-radius: 4px;
          outline: none;
        }
        
        .input-box button {
          background: #0b93f6;
          color: #fff;
          border: none;
          padding: 10px 16px;
          border-radius: 4px;
          cursor: pointer;
        }
        
        .input-box button:hover {
          background: #0973c6;
        }
      `}</style>

      <div className="chat-container">
        <div className="messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message-item ${msg.sender}`}>
              <div className="message-bubble">
                {msg.sender === 'selnaz' && (
                  <span className="sender-name">Selnaz</span>
                )}
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        <div className="input-box">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Mesaj yazın..."
          />
          <button onClick={() => {
            if (input.trim()) {
              setMessages([...messages, {text: input, sender: 'user'}]);
              setInput('');
            }
          }}>
            Göndər
          </button>
        </div>
      </div>
    </>
  );
};

export default Testai;