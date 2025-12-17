
import React, { useState } from 'react';
import type { MindMapNode, Flashcard } from '../types';
import { FlashcardIcon } from './icons/FlashcardIcon';

interface FlashcardPanelProps {
  mindMapData: MindMapNode;
  onGenerate: () => void;
  isGenerating: boolean;
  error: string | null;
  flashcards: Flashcard[] | null;
}

const FlashcardComponent: React.FC<{ card: Flashcard }> = ({ card }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    return (
        <div className="w-full h-full perspective-1000" onClick={() => setIsFlipped(!isFlipped)}>
            <div className={`relative w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                {/* Front of card */}
                <div className="absolute w-full h-full backface-hidden bg-white border border-gray-200 rounded-xl shadow-lg flex flex-col justify-center items-center p-6 text-center">
                    <p className="text-xs text-blue-500 font-semibold mb-2">CÂU HỎI</p>
                    <p className="text-lg md:text-xl font-semibold text-gray-800">{card.question}</p>
                </div>
                {/* Back of card */}
                <div className="absolute w-full h-full backface-hidden bg-blue-50 border border-blue-200 rounded-xl shadow-lg flex flex-col justify-center items-center p-6 text-center rotate-y-180">
                     <p className="text-xs text-green-500 font-semibold mb-2">TRẢ LỜI</p>
                    <p className="text-md md:text-lg text-gray-700">{card.answer}</p>
                </div>
            </div>
        </div>
    );
}


export const FlashcardPanel: React.FC<FlashcardPanelProps> = ({
  mindMapData,
  onGenerate,
  isGenerating,
  error,
  flashcards,
}) => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const topic = mindMapData.name.length > 40 ? `${mindMapData.name.substring(0, 37)}...` : mindMapData.name;

  const goToNextCard = () => {
    if (flashcards) {
        setCurrentCardIndex((prev) => (prev + 1) % flashcards.length);
    }
  }

  const goToPrevCard = () => {
    if (flashcards) {
        setCurrentCardIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }
  }


  return (
    <div className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-gray-200/50">
      <div className="text-center">
        <h3 className="font-bold text-xl text-gray-800 flex items-center justify-center gap-2">
          <FlashcardIcon className="w-6 h-6" />
          Flashcard Ghi Nhớ
        </h3>
        <p className="text-md text-gray-500 mt-1">
          Ôn tập và ghi nhớ kiến thức về chủ đề: "{topic}".
        </p>
      </div>
      
      <div className="mt-6">
        {!flashcards ? (
            <button
              onClick={onGenerate}
              disabled={isGenerating}
              className="w-full max-w-md mx-auto h-32 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg text-white text-xl font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-70 transform hover:-translate-y-1"
            >
              {isGenerating ? (
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
              ) : (
                'Tạo Flashcard Ghi Nhớ'
              )}
            </button>
        ) : (
           <div className="max-w-xl mx-auto">
               <div className="w-full h-64 mb-4">
                  <FlashcardComponent key={currentCardIndex} card={flashcards[currentCardIndex]} />
               </div>
               <div className="flex items-center justify-between">
                    <button onClick={goToPrevCard} className="px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-md hover:bg-gray-300 transition-colors">Câu trước</button>
                    <p className="text-gray-600 font-medium">{currentCardIndex + 1} / {flashcards.length}</p>
                    <button onClick={goToNextCard} className="px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-md hover:bg-gray-300 transition-colors">Câu sau</button>
               </div>
           </div>
        )}
      </div>
      {error && <div className="text-red-500 bg-red-100 p-3 rounded-md mt-4 text-sm text-center max-w-md mx-auto">{error}</div>}
       <style>{`
            .perspective-1000 { perspective: 1000px; }
            .preserve-3d { transform-style: preserve-3d; }
            .rotate-y-180 { transform: rotateY(180deg); }
            .backface-hidden { backface-visibility: hidden; }
       `}</style>
    </div>
  );
};