import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, X, Send, PhoneCall } from 'lucide-react';

export const LiveChatWidget: React.FC = () => {
  const { chatMessages, sendUserMessage, bankDetails, activeSiteContent } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [chatMessages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendUserMessage(inputText);
    setInputText('');
  };

  const waClean = bankDetails.whatsappNumber.replace(/\D/g, '') || '2349157062582';
  const whatsAppPhone = waClean.startsWith('234') ? `0${waClean.slice(3)}` : waClean;
  const whatsAppMsg = encodeURIComponent(
    'Hello Luke Chukwunta, I visited your website and would like to place an order or enquiry.'
  );
  const whatsAppLink = `https://wa.me/${waClean}?text=${whatsAppMsg}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none print:hidden">
      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[340px] sm:w-[380px] bg-[#0c1611]/95 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200 text-white">

          {/* Header */}
          <div className="bg-[#133e36] px-5 py-4 flex items-center justify-between border-b border-white/15">
            <div className="flex items-center gap-3">
              <img
                src="/luke_chukwunta_logo.jpg"
                alt="Logo"
                data-protected="true"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-[#cca159]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm tracking-tight">
                    {activeSiteContent.brandName || "Luke Chukwunta Int'l"}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="typo-caption text-emerald-300 font-medium">Online</span>
                  </div>
                </div>
                <p className="typo-caption text-[#cca159]">De LUKE Agro Palm &amp; Digital Desk</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="p-4 flex-1 h-[290px] overflow-y-auto space-y-3 text-xs">
            {chatMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed shadow-sm ${
                      isUser
                        ? 'bg-[#1a5b4f] text-white rounded-br-none'
                        : 'bg-white/10 text-white/95 rounded-bl-none border border-white/10'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-white/40 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input Form */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-white/5 border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Type a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-white/10 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-emerald-400"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2 bg-[#1a5b4f] hover:bg-[#154c42] disabled:opacity-40 text-white rounded-xl transition-all cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Underneath Action: Chat on WhatsApp */}
          <div className="p-3 pt-0 bg-white/5">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-black font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-black" />
              <span>Chat on WhatsApp ({whatsAppPhone})</span>
            </a>
          </div>

        </div>
      )}

      {/* Floating Prompt Speech Bubble seen in screenshots */}
      {!isOpen && showBubble && (
        <div className="absolute bottom-2 right-16 mb-1 mr-2 bg-white text-gray-800 px-4 py-2 rounded-2xl shadow-xl border border-gray-200 flex items-center gap-3 whitespace-nowrap animate-in fade-in slide-in-from-right-3 duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowBubble(false);
            }}
            className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px] hover:bg-gray-700 transition-colors"
            title="Dismiss"
          >
            ✕
          </button>
          <div className="text-xs">
            <span className="font-semibold block text-gray-900 leading-tight">Hey there!</span>
            <span className="text-[11px] text-gray-600">How can we help you?</span>
          </div>
          {/* Bubble tail */}
          <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent border-l-8 border-l-white drop-shadow-sm" />
        </div>
      )}

      {/* Default Circular Floating Button matching the exact deep green style */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#005930] hover:bg-[#004726] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(0,89,48,0.55)] border border-emerald-400/40 transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer relative"
        aria-label="Open Live Chat"
        title="Agrotech Institutional Support"
      >
        {isOpen ? (
          <X className="w-6 h-6 transition-transform group-hover:rotate-90" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6 transition-transform group-hover:scale-110" />
            <span className="absolute top-1 right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white" />
          </>
        )}
      </button>
    </div>
  );
};
