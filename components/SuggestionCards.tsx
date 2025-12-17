import React from 'react';
import { ChartIcon } from './icons/ChartIcon';
import { ChatIcon } from './icons/ChatIcon';
import { BookIcon } from './icons/BookIcon';

const suggestions = [
  {
    icon: ChartIcon,
    title: "Chiến lược học tập",
    description: "Các phương pháp học tập thông minh và đạt điểm cao.",
    bgColor: "bg-blue-100",
    iconColor: "text-blue-500",
  },
  {
    icon: ChatIcon,
    title: "Giao tiếp hiệu quả",
    description: "Kỹ năng mềm cần thiết cho học sinh.",
    bgColor: "bg-green-100",
    iconColor: "text-green-500",
  },
  {
    icon: BookIcon,
    title: "Đọc sách thông minh",
    description: "Tóm tắt và ghi nhớ kiến thức từ sách.",
    bgColor: "bg-red-100",
    iconColor: "text-red-500",
  },
];

interface SuggestionCardsProps {
  onSuggestionClick: (prompt: string) => void;
}

export const SuggestionCards: React.FC<SuggestionCardsProps> = ({ onSuggestionClick }) => {
  return (
    <div id="features" className="mt-16 text-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {suggestions.map((card, index) => (
          <div 
            key={index} 
            onClick={() => onSuggestionClick(card.title)}
            className="relative bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md border border-gray-200/60 text-left transform hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="absolute -bottom-4 -right-4 w-24 h-24 text-gray-200/40 opacity-70">
              <card.icon className="w-full h-full" />
            </div>
            <div className="relative">
              <div className={`w-12 h-12 ${card.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                <card.icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
              <h3 className="font-bold text-lg text-gray-800">{card.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};