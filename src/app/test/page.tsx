// 'use client';

// import React, { useState, useEffect, useRef, useCallback } from 'react';
// import axios from 'axios';
// import SockJS from "sockjs-client";
// import { Client } from "@stomp/stompjs";
// import { v4 as uuidv4 } from "uuid";
// import ReactMarkdown from "react-markdown";
// import { Send, Loader2 } from "lucide-react";
// import { axoisUrl } from '@/lib/api/axios';

// const TestPage = () => {
//   const client = useRef<Client | null>(null);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const textareaRef = useRef<HTMLTextAreaElement>(null);
//   const messagesContainerRef = useRef<HTMLDivElement>(null);

//   const [connected, setConnected] = useState(false);
//   const [messageContent, setMessageContent] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [receiverId, setReceiverId] = useState<string | null>(null);
//   const [isTyping, setIsTyping] = useState(false);
//   const [messages, setMessages] = useState<Array<{
//     id: string;
//     message: string;
//     timestamp: string;
//     uuid: string;
//     status: "selnaz" | "user";
//   }>>([]);
//   const [token] = useState<string | null>(null);

//   // Base URL from the provided endpoint
//   const BASE_URL = `${axoisUrl}/selnaz`;

//   // Auto-resize textarea (optimized with useCallback)
//   const handleTextareaResize = useCallback(() => {
//     if (textareaRef.current) {
//       textareaRef.current.style.height = "auto";
//       textareaRef.current.style.height =
//         Math.min(textareaRef.current.scrollHeight, 120) + "px";
//     }
//   }, []);

//   useEffect(() => {
//     handleTextareaResize();
//   }, [messageContent, handleTextareaResize]);

//   // Scroll to bottom when messages change (optimized)
//   const scrollToBottom = useCallback(() => {
//     if (messagesContainerRef.current) {
//       messagesContainerRef.current.scrollTo({
//         top: messagesContainerRef.current.scrollHeight,
//         behavior: "smooth",
//       });
//     }
//   }, []);

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages.length, scrollToBottom]);

//   const parseJwt = useCallback((tkn: string) => {
//     try {
//       const payload = JSON.parse(atob(tkn.split(".")[1]));
//       return payload;
//     } catch {
//       return null;
//     }
//   }, []);

//   const connect = useCallback(() => {
//     const localToken = token || (typeof window !== 'undefined' ? localStorage.getItem("token") : null);
    
//     if (!localToken) {
//       return;
//     }

//     const payload = parseJwt(localToken);
//     const recId = payload?.sub;
    
//     if (!recId) {
//       return;
//     }

//     setReceiverId(recId);

//     const sock = new SockJS(`${BASE_URL}/ws/chat?token=${localToken}`);
    
//     client.current = new Client({
//       webSocketFactory: () => sock,
//       connectHeaders: {
//         token: `Bearer ${localToken}`,
//         Authorization: `Bearer ${localToken}`,
//       },
//       onConnect: () => {
//         setConnected(true);
        
//         client.current?.subscribe("/user/queue/chat", (msg) => {
//           let content: any;
//           if (msg.binaryBody) {
//             const decoder = new TextDecoder("utf-8");
//             const decoded = decoder.decode(
//               new Uint8Array(Object.values(msg._binaryBody))
//             );
//             content = JSON.parse(decoded);
//           } else {
//             content = JSON.parse(msg.body);
//           }

//           // Only log messages from Selnaz
//           console.log("Selnazdan gelen mesaj:", content);

//           if (content.typing !== undefined) {
//             setIsTyping(content.typing);
//             return;
//           }

//           const selnazMessage = {
//             id: uuidv4(),
//             message: content.message,
//             timestamp: new Date().toISOString(),
//             uuid: uuidv4(),
//             status: "selnaz" as const,
//           };

//           setMessages(prev => [...prev, selnazMessage]);
//           setLoading(false);
//           setIsTyping(false);
//         });
//       },
//       onDisconnect: () => {
//         setConnected(false);
//       },
//       onStompError: (frame) => {
//         console.error("STOMP Xətası:", frame.headers["message"]);
//       },
//     });

//     client.current.activate();
//   }, [token, parseJwt]);

//   // Initialize chat
//   useEffect(() => {
//     connect();
//     return () => {
//       disconnect();
//     };
//   }, [connect]);

//   // Token handling
//   useEffect(() => {
//     const localToken = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    
//     if (!localToken) {
//       axios
//         .get(`${axoisUrl}/selnaz`)
//         .then((res) => {
//           const t = res.data.token;
//           if (typeof window !== 'undefined') {
//             localStorage.setItem("token", t);
//             window.location.reload();
//           }
//         })
//         .catch((err) => {
//           console.error("Token alınmadı:", err);
//         });
//     }
//   }, []);

//   const disconnect = () => {
//     client.current?.deactivate();
//     setConnected(false);
//   };

//   const sendMessageWithText = (text: string) => {
//     const trimmed = (text || "").trim();
    
//     if (!trimmed) {
//       return;
//     }

//     const localToken = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    
//     if (client.current && connected && localToken && receiverId) {
//       const newMessage = {
//         id: uuidv4(),
//         message: trimmed,
//         timestamp: new Date().toISOString(),
//         uuid: uuidv4(),
//         status: "user" as const,
//       };
      
//       setMessages(prev => [...prev, newMessage]);
      
//       setLoading(true);
//       setIsTyping(false);
      
//       const messagePayload = {
//         message: trimmed,
//         receiverId: receiverId,
//       };
      
//       client.current.publish({
//         destination: "/chat/send",
//         headers: { token: `Bearer ${localToken}` },
//         body: JSON.stringify(messagePayload),
//       });
//     }
//   };

//   const sendMessage = () => {
//     sendMessageWithText(messageContent);
//     setMessageContent("");
//   };

//   const formatTime = (timestamp: string) => {
//     const date = new Date(timestamp);
//     return date.toLocaleTimeString("az-AZ", {
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const TypingIndicator = () => (
//     <div className="flex space-x-1">
//       <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
//       <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
//       <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
//       <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl h-[600px] flex flex-col">
//         {/* Header */}
//         <div className="p-4 border-b border-gray-200 flex justify-between items-center">
//           <div className="flex items-center space-x-2">
//             <h1 className="text-xl font-bold text-gray-800">Selnaz Chat Bot</h1>
//             <div className={`px-2 py-1 rounded-full text-xs font-medium ${
//               connected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//             }`}>
//               {connected ? 'ONLINE' : 'OFFLINE'}
//             </div>
//           </div>
//         </div>

//         {/* Messages Container */}
//         <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={messagesContainerRef}>
//           {messages.map((msg) => (
//             <div
//               key={msg.id}
//               className={`flex ${msg.status === "selnaz" ? "justify-start" : "justify-end"}`}
//             >
//               <div
//                 className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
//                   msg.status === "selnaz"
//                     ? "bg-gray-100 text-gray-800"
//                     : "bg-blue-600 text-white"
//                 }`}
//               >
//                 {msg.status === "selnaz" && (
//                   <div className="text-xs font-semibold text-gray-600 mb-1">
//                     Selnaz
//                   </div>
//                 )}
//                 <div className="text-sm">
//                   <ReactMarkdown>{msg.message}</ReactMarkdown>
//                 </div>
//                 <div className={`text-xs mt-1 ${
//                   msg.status === "selnaz" ? "text-gray-500" : "text-blue-100"
//                 }`}>
//                   {formatTime(msg.timestamp)}
//                 </div>
//               </div>
//             </div>
//           ))}

//           {loading && (
//             <div className="flex justify-start">
//               <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-gray-100 text-gray-800">
//                 <div className="text-xs font-semibold text-gray-600 mb-1">
//                   Selnaz
//                 </div>
//                 <TypingIndicator />
//               </div>
//             </div>
//           )}

//           {isTyping && !loading && (
//             <div className="flex justify-start">
//               <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-gray-100 text-gray-800">
//                 <div className="text-xs font-semibold text-gray-600 mb-1">
//                   Selnaz
//                 </div>
//                 <TypingIndicator />
//               </div>
//             </div>
//           )}

//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input Container */}
//         <div className="p-4 border-t border-gray-200">
//           <div className="flex space-x-2">
//             <textarea
//               ref={textareaRef}
//               placeholder="Selnaza mesaj yaz..."
//               value={messageContent}
//               onChange={(e) => {
//                 setMessageContent(e.target.value);
//               }}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" && !e.shiftKey) {
//                   e.preventDefault();
//                   sendMessage();
//                 }
//               }}
//               rows={1}
//               className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
//               disabled={!connected}
//             />
//             <button
//               onClick={() => {
//                 sendMessage();
//               }}
//               disabled={loading || !connected || !messageContent.trim()}
//               className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
//             >
//               {loading ? (
//                 <Loader2 size={20} className="animate-spin" />
//               ) : (
//                 <Send size={20} />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TestPage;