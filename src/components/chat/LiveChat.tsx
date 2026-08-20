import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Smile, Users, X, Minimize2, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage, ChatRoom, User } from '../../types';
import authService from '../../services/auth';
import apiService from '../../services/api';

interface LiveChatProps {
  isOpen: boolean;
  onClose: () => void;
  roomId?: string;
  collaborationMode?: boolean;
}

const LiveChat: React.FC<LiveChatProps> = ({ 
  isOpen, 
  onClose, 
  roomId, 
  collaborationMode = false 
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<User[]>([]);
  const [currentRoom, setCurrentRoom] = useState<ChatRoom | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    if (isOpen && roomId) {
      loadChatRoom();
      loadMessages();
      // In a real implementation, you'd set up WebSocket connection here
      setupWebSocketConnection();
    }

    return () => {
      // Cleanup WebSocket connection
      cleanupWebSocketConnection();
    };
  }, [isOpen, roomId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadChatRoom = async () => {
    if (!roomId) return;

    try {
      const response = await apiService.get(`/chat/rooms/${roomId}`);
      if (response.success) {
        setCurrentRoom(response.data as ChatRoom);
      }
    } catch (error) {
      console.error('Error loading chat room:', error);
    }
  };

  const loadMessages = async () => {
    if (!roomId) return;

    setIsLoading(true);
    try {
      const response = await apiService.getChatMessages(roomId);
      if (response.success) {
        setMessages(response.data as ChatMessage[]);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setupWebSocketConnection = () => {
    // WebSocket implementation would go here
    // For now, we'll simulate real-time updates
    console.log('Setting up WebSocket connection for room:', roomId);
  };

  const cleanupWebSocketConnection = () => {
    // WebSocket cleanup would go here
    console.log('Cleaning up WebSocket connection');
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !roomId || !currentUser) return;

    const tempMessage: ChatMessage = {
      id: `temp-${Date.now()}`,
      content: newMessage,
      senderId: currentUser.id,
      sender: currentUser,
      roomId,
      type: 'text',
      createdAt: new Date().toISOString(),
    };

    // Optimistically add message
    setMessages(prev => [...prev, tempMessage]);
    setNewMessage('');

    try {
      const response = await apiService.sendMessage(roomId, newMessage);
      if (response.success) {
        // Replace temp message with real one
        setMessages(prev => 
          prev.map(msg => 
            msg.id === tempMessage.id ? response.data as ChatMessage : msg
          )
        );
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Remove temp message on error
      setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id));
    }
  };

  const handleFileUpload = async (file: File) => {
    if (!roomId || !currentUser) return;

    try {
      // Upload file first
      const uploadResponse = await apiService.uploadFile(file, 'chat');
      if (uploadResponse.success) {
        // Send file message
        const fileMessage = {
          content: uploadResponse.data.url,
          type: 'file',
          metadata: {
            filename: file.name,
            size: file.size,
            type: file.type,
          },
        };

        await apiService.sendMessage(roomId, JSON.stringify(fileMessage), 'file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  const formatMessageTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('es-CL', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOwnMessage = (message: ChatMessage) => {
    return message.senderId === currentUser?.id;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className={`fixed bottom-4 right-4 bg-carbon rounded-2xl shadow-2xl border border-asphalt z-50 ${
          isMinimized ? 'w-80 h-16' : 'w-96 h-[500px]'
        } transition-all duration-300`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-asphalt">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div>
              <h3 className="font-serif font-bold text-white text-sm">
                {collaborationMode ? 'Chat de Colaboración' : 'Chat en Vivo'}
              </h3>
              <p className="text-gray-400 text-xs">
                {onlineUsers.length} usuarios conectados
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 h-80">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-oxblood"></div>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${isOwnMessage(message) ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs px-3 py-2 rounded-lg ${
                          isOwnMessage(message)
                            ? 'bg-oxblood text-white'
                            : 'bg-asphalt text-gray-300'
                        }`}
                      >
                        {!isOwnMessage(message) && (
                          <p className="text-xs text-gray-400 mb-1">
                            {message.sender.displayName}
                          </p>
                        )}
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {formatMessageTime(message.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-asphalt">
              <div className="flex items-center space-x-2">
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Escribe un mensaje..."
                    className="w-full bg-asphalt border border-street-gray rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300 text-sm"
                  />
                </div>
                
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
                
                <label
                  htmlFor="file-upload"
                  className="p-2 text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  <Paperclip className="w-4 h-4" />
                </label>
                
                <button
                  type="button"
                  className="p-2 text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <Smile className="w-4 h-4" />
                </button>
                
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="bg-oxblood hover:bg-grunge-red disabled:bg-gray-600 text-white p-2 rounded-lg transition-colors duration-300"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default LiveChat;