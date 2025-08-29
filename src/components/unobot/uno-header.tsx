"use client";

import React from 'react';
import { GraduationCap, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const UnoHeader = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 shadow-lg">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-full">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Unobot</h1>
            <p className="text-blue-100 text-sm">Seu Guia de Estudos</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="bg-yellow-400 text-yellow-900 hover:bg-yellow-300">
            <Star className="w-3 h-3 mr-1" />
            Escola Unas Sales
          </Badge>
        </div>
      </div>
    </header>
  );
};