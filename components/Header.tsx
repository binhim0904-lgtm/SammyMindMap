import React from 'react';
import { LogoIcon } from './icons/LogoIcon';

interface HeaderProps {
  showCreateNewButton?: boolean;
  onCreateNew?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ showCreateNewButton, onCreateNew }) => {
  return (
    <header className="py-6 px-4 md:px-8">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg shadow-md">
            <LogoIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800 tracking-tighter">Sammy AI Lab</h1>
            <p className="text-xs text-gray-500 font-medium tracking-wide">NEXT-GEN MINDMAP</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
          {!showCreateNewButton && (
            <>
              <a href="#features" className="hover:text-[#4A6CF7] transition-colors">Tính năng</a>
              <a href="#instructions-section" className="hover:text-[#4A6CF7] transition-colors">Hướng dẫn</a>
            </>
          )}
          {showCreateNewButton && (
            <button 
              onClick={onCreateNew}
              className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 font-semibold rounded-lg shadow-sm border border-gray-200 hover:bg-gray-100 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Tạo mới
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
