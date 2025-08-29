"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Book, BookOpen } from 'lucide-react';

interface ResponseTypeSelectorProps {
  responseType: 'curto' | 'medio' | 'detalhado';
  onResponseTypeChange: (type: 'curto' | 'medio' | 'detalhado') => void;
}

export const ResponseTypeSelector: React.FC<ResponseTypeSelectorProps> = ({
  responseType,
  onResponseTypeChange,
}) => {
  const options = [
    { 
      value: 'curto' as const, 
      label: 'Resumo Curto', 
      icon: FileText,
      description: 'Resposta objetiva e direta'
    },
    { 
      value: 'medio' as const, 
      label: 'Resumo Médio', 
      icon: Book,
      description: 'Explicação equilibrada'
    },
    { 
      value: 'detalhado' as const, 
      label: 'Resumo Detalhado', 
      icon: BookOpen,
      description: 'Explicação completa e exemplos'
    },
  ];

  return (
    <div className="mb-4">
      <p className="text-sm text-gray-600 mb-2 font-medium">Tipo de Resposta:</p>
      <div className="flex space-x-2">
        {options.map((option) => (
          <Button
            key={option.value}
            variant={responseType === option.value ? "default" : "outline"}
            size="sm"
            onClick={() => onResponseTypeChange(option.value)}
            className={`flex items-center space-x-2 ${
              responseType === option.value 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'border-blue-200 hover:bg-blue-50 hover:border-blue-300'
            }`}
          >
            <option.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{option.label}</span>
            <span className="sm:hidden">{option.label.split(' ')[1]}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};