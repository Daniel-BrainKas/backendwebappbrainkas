
import React, { useState, useRef, useEffect, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BrainKasLogo, SendIcon } from '../components/ui/Icons';
import useAuth from '../hooks/useAuth';
import type { ChatMessage } from '../types';
import { getAIChatResponse } from '../services/api';

const DashboardAIPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: 'Selamat datang di BrainKas! Saya asisten keuangan Anda. Apa yang bisa saya bantu hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { currentUser } = useAuth();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        if (!currentUser) throw new Error("User not authenticated");
        const idToken = await currentUser.getIdToken();
        const { response } = await getAIChatResponse(idToken, input);
        const aiMessage: ChatMessage = { sender: 'ai', text: response };
        setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
        console.error("Failed to get AI response:", error);
        const errorMessage: ChatMessage = { sender: 'ai', text: 'Maaf, terjadi kesalahan. Silakan coba lagi.' };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-text-primary">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <BrainKasLogo className="w-8 h-8" />
          <span className="text-xl font-bold">BrainKas</span>
        </div>
        <Link to="/settings">
            <img src={`https://picsum.photos/seed/${currentUser?.uid}/40/40`} alt="Profile" className="w-10 h-10 rounded-full" />
        </Link>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-card text-text-primary rounded-bl-none'}`}>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="max-w-xs p-3 rounded-2xl bg-card text-text-primary rounded-bl-none">
                    <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-text-secondary rounded-full animate-pulse"></span>
                        <span className="w-2 h-2 bg-text-secondary rounded-full animate-pulse delay-150"></span>
                        <span className="w-2 h-2 bg-text-secondary rounded-full animate-pulse delay-300"></span>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      <footer className="p-4 border-t border-border">
        <form onSubmit={handleSubmit} className="flex items-center bg-card rounded-lg p-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanyakan sesuatu pada asisten..."
            className="flex-1 bg-transparent text-text-primary outline-none px-2"
            disabled={isLoading}
          />
          <button type="submit" className="bg-primary p-2 rounded-md text-white disabled:opacity-50" disabled={isLoading || !input.trim()}>
            <SendIcon className="w-5 h-5" />
          </button>
        </form>
      </footer>
    </div>
  );
};

export default DashboardAIPage;
