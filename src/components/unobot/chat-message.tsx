"use client";

import React from 'react';
import { User, Bot } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Message } from './unobot-chat';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === 'bot';
  
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`flex items-start space-x-2 max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse space-x-reverse'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isBot ? 'bg-blue-600 text-white' : 'bg-green-500 text-white'
        }`}>
          {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
        </div>
        
        {/* Mensagem */}
        <div className={`rounded-2xl px-4 py-3 ${
          isBot 
            ? 'bg-blue-600 text-white rounded-bl-sm' 
            : 'bg-green-400 text-black rounded-br-sm'
        }`}>
          {/* Badge do tipo de resposta para mensagens do bot */}
          {isBot && message.responseType && (
            <Badge 
              variant="secondary" 
              className="mb-2 bg-white/20 text-white hover:bg-white/30 text-xs"
            >
              {message.responseType === 'curto' && '📝 Resumo Curto'}
              {message.responseType === 'medio' && '📖 Resumo Médio'}
              {message.responseType === 'detalhado' && '📚 Resumo Detalhado'}
            </Badge>
          )}
          
          <div className="whitespace-pre-wrap text-sm leading-relaxed">
            {message.content}
          </div>
          
          <div className={`text-xs mt-2 opacity-70 ${
            isBot ? 'text-blue-100' : 'text-green-800'
          }`}>
            {message.timestamp.toLocaleTimeString('pt-BR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>
      </div>
    </div>
  );
};