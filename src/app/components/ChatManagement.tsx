import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Search, Send, Paperclip, MoreVertical, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';

interface ChatManagementProps {
  navigateTo: (screen: Screen) => void;
}

interface Chat {
  id: string;
  company: string;
  recruiter: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

interface Message {
  id: string;
  sender: 'user' | 'recruiter';
  text: string;
  timestamp: string;
}

export function ChatManagement({ navigateTo }: ChatManagementProps) {
  const [selectedChat, setSelectedChat] = useState<string>('1');
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const chats: Chat[] = [
    {
      id: '1',
      company: 'TechCorp Inc.',
      recruiter: 'Sarah Johnson',
      lastMessage: 'When would you be available for an interview?',
      timestamp: '10:30 AM',
      unread: 2
    },
    {
      id: '2',
      company: 'DesignHub',
      recruiter: 'Mike Chen',
      lastMessage: 'Your portfolio looks impressive!',
      timestamp: 'Yesterday',
      unread: 0
    },
    {
      id: '3',
      company: 'StartupXYZ',
      recruiter: 'Emily Davis',
      lastMessage: 'Thanks for applying. We\'d love to discuss further.',
      timestamp: '2 days ago',
      unread: 1
    },
    {
      id: '4',
      company: 'CloudTech Solutions',
      recruiter: 'David Wilson',
      lastMessage: 'Can you share your availability for next week?',
      timestamp: '3 days ago',
      unread: 0
    }
  ];

  const messages: Record<string, Message[]> = {
    '1': [
      { id: '1', sender: 'recruiter', text: 'Hi! Thanks for applying to the Senior Frontend Developer position.', timestamp: '10:15 AM' },
      { id: '2', sender: 'user', text: 'Thank you for reaching out! I\'m very interested in this opportunity.', timestamp: '10:20 AM' },
      { id: '3', sender: 'recruiter', text: 'Great! I\'d like to schedule an interview. When would you be available for an interview?', timestamp: '10:30 AM' }
    ],
    '2': [
      { id: '1', sender: 'recruiter', text: 'Your portfolio looks impressive!', timestamp: 'Yesterday' },
      { id: '2', sender: 'recruiter', text: 'We would like to move forward with your application.', timestamp: 'Yesterday' }
    ],
    '3': [
      { id: '1', sender: 'recruiter', text: 'Thanks for applying. We\'d love to discuss further.', timestamp: '2 days ago' }
    ],
    '4': [
      { id: '1', sender: 'recruiter', text: 'Can you share your availability for next week?', timestamp: '3 days ago' }
    ]
  };

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      console.log('Sending message:', messageInput);
      setMessageInput('');
    }
  };

  const currentMessages = messages[selectedChat] || [];
  const currentChat = chats.find(c => c.id === selectedChat);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="chat" navigateTo={navigateTo} />
      
      <main className="flex-1 flex flex-col overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="flex-1 flex flex-col lg:flex-row pt-20">
        {/* Chat List */}
        <div className="w-full lg:w-80 bg-white border-r border-[#d3d3d3]/30 flex flex-col shadow-xl">
          <div className="p-6 border-b border-[#d3d3d3]/30">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-[#000000]">Messages</h2>
              <Sparkles className="w-5 h-5 text-[#FFC300] animate-pulse" />
            </div>
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#FFC300] transition-colors" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#f6f6f6] border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`p-4 border-b border-[#d3d3d3]/30 cursor-pointer transition-all ${
                  selectedChat === chat.id 
                    ? 'bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 border-l-4 border-l-[#FFC300]' 
                    : 'hover:bg-[#f6f6f6]'
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-[#000000] font-medium">{chat.company}</h4>
                  {chat.unread > 0 && (
                    <span className="w-6 h-6 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-full flex items-center justify-center text-xs font-medium shadow-lg">
                      {chat.unread}
                    </span>
                  )}
                </div>
                <p className="text-[#6f6f6f] text-sm mb-1">{chat.recruiter}</p>
                <div className="flex items-center justify-between">
                  <p className="text-[#6f6f6f] text-sm truncate flex-1">{chat.lastMessage}</p>
                  <span className="text-[#6f6f6f] text-xs ml-2 whitespace-nowrap">{chat.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {currentChat ? (
            <>
              <div className="p-6 border-b border-[#d3d3d3]/30 flex items-center justify-between bg-gradient-to-r from-[#f6f6f6] to-white shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-[#FFC300] text-lg font-medium">
                      {currentChat.company.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[#000000] font-medium">{currentChat.company}</h3>
                    <p className="text-[#6f6f6f] text-sm flex items-center gap-1">
                      <Zap className="w-3 h-3 text-[#FFC300]" />
                      {currentChat.recruiter}
                    </p>
                  </div>
                </div>
                <button className="p-2 hover:bg-white rounded-xl transition-colors">
                  <MoreVertical className="w-5 h-5 text-[#6f6f6f]" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-white to-[#f6f6f6]/30">
                {currentMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-md px-4 py-3 rounded-2xl shadow-lg ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6]'
                          : 'bg-white text-[#000000] border border-[#d3d3d3]/30'
                      }`}
                    >
                      <p className="mb-1">{message.text}</p>
                      <p className={`text-xs ${message.sender === 'user' ? 'text-[#d3d3d3]' : 'text-[#6f6f6f]'}`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-[#d3d3d3]/30 bg-gradient-to-r from-[#f6f6f6] to-white">
                <div className="flex items-center gap-3">
                  <button className="p-3 hover:bg-white rounded-xl transition-all transform hover:scale-110 border border-[#d3d3d3]/30">
                    <Paperclip className="w-5 h-5 text-[#6f6f6f]" />
                  </button>
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="p-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-110 active:scale-95"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#6f6f6f]">
                  <Sparkles className="w-3 h-3 text-[#FFC300]" />
                  <span>AI-powered spam protection enabled</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#f6f6f6] to-white">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                  <Sparkles className="w-10 h-10 text-[#023047] animate-pulse" />
                </div>
                <p className="text-[#6f6f6f]">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
        </div>
      </main>
    </div>
  );
}
