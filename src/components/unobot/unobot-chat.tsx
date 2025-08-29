"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Send, BookOpen, Brain, Target, Lightbulb, Zap, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChatMessage } from './chat-message';
import { UnoHeader } from './uno-header';
import { ResponseTypeSelector } from './response-type-selector';
import { generateBotResponse } from '@/lib/unobot-responses';

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  responseType?: 'curto' | 'medio' | 'detalhado';
}

export const UnoBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'E aí! 👋 Sou o Unobot da Escola Unas Sales!\n\nVim aqui pra te ajudar a estudar de um jeito mais tranquilo e eficiente. Posso fazer resumos, explicar conceitos, criar quizzes... o que você precisar!\n\nO que você tá estudando hoje? Ou tem alguma matéria que tá te dando dor de cabeça? 😅',
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [responseType, setResponseType] = useState<'curto' | 'medio' | 'detalhado'>('medio');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simular delay de digitação mais natural
    const typingDelay = Math.random() * 1000 + 800; // 800ms a 1800ms
    
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue, responseType);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date(),
        responseType,
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, typingDelay);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    { icon: BookOpen, label: 'Resumir Matéria', action: 'Preciso de um resumo sobre' },
    { icon: Brain, label: 'Explicar Conceito', action: 'Não entendi' },
    { icon: Target, label: 'Criar Quiz', action: 'Faz um quiz sobre' },
    { icon: Lightbulb, label: 'Exemplo Prático', action: 'Me dá um exemplo de' },
    { icon: Zap, label: 'Dica de Estudo', action: 'Como estudar melhor' },
    { icon: Heart, label: 'Motivação', action: 'Tô desanimado com os estudos' },
  ];

  const handleQuickAction = (action: string) => {
    setInputValue(action + ' ');
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <UnoHeader />
      
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-4">
        {/* Área de mensagens */}
        <Card className="flex-1 p-4 mb-4 overflow-hidden flex flex-col bg-white/80 backdrop-blur-sm border-blue-200">
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            
            {isTyping && (
              <div className="flex items-center space-x-2 text-blue-600">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-sm">Unobot está pensando...</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </Card>

        {/* Ações rápidas */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2 font-medium">Ações Rápidas:</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {quickActions.map((item, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction(item.action)}
                className="flex items-center space-x-2 h-auto p-3 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all"
              >
                <item.icon className="w-4 h-4 text-blue-600" />
                <span className="text-xs hidden sm:inline">{item.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Seletor de tipo de resposta */}
        <ResponseTypeSelector 
          responseType={responseType} 
          onResponseTypeChange={setResponseType} 
        />

        {/* Área de input */}
        <div className="flex space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite sua pergunta, dúvida ou o que você quer estudar..."
            className="flex-1 border-blue-200 focus:border-blue-400 focus:ring-blue-400"
            disabled={isTyping}
          />
          <Button 
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};