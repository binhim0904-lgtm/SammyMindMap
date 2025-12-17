import React, { useState, useRef } from 'react';
import type { InputMode, Tab } from '../types';
import { SuggestionIcon } from './icons/SuggestionIcon';
import { PdfIcon } from './icons/PdfIcon';
import { TextIcon } from './icons/TextIcon';
import { WebIcon } from './icons/WebIcon';
import { ImageIcon } from './icons/ImageIcon';

const TABS: Tab[] = [
  { id: 'suggestion', name: 'Lời gợi ý đơn giản', icon: SuggestionIcon },
  { id: 'pdf', name: 'PDF / Tài liệu', icon: PdfIcon },
  { id: 'text', name: 'Văn bản dài', icon: TextIcon },
  { id: 'web', name: 'Trang web', icon: WebIcon },
  { id: 'image', name: 'Hình ảnh', icon: ImageIcon },
];

interface InputAreaProps {
  onCreate: (mode: InputMode, prompt: string, file?: File) => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onCreate, isLoading }) => {
  const [activeTab, setActiveTab] = useState<InputMode>('suggestion');
  const [prompt, setPrompt] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };
  
  const getPlaceholder = () => {
    switch(activeTab) {
      case 'web':
        return 'Dán nội dung từ trang web vào đây...';
      case 'image':
        return 'Mô tả nội dung trong ảnh hoặc yêu cầu tạo mindmap...';
      case 'pdf':
        return 'Mô tả nội dung trong tài liệu hoặc yêu cầu tóm tắt...';
      default:
        return 'Mô tả nội dung bạn muốn tạo mindmap...';
    }
  }

  const handleSubmit = () => {
    if (isLoading || !prompt) return;
    if ((activeTab === 'image' || activeTab === 'pdf') && !file) {
      alert("Vui lòng tải lên một tệp cho chế độ này.");
      return;
    }
    onCreate(activeTab, prompt, file || undefined);
  };
  
  const isFileUploadTab = activeTab === 'image' || activeTab === 'pdf';

  return (
    <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-xl p-4 sm:p-6 rounded-2xl shadow-lg border border-gray-200/50">
      <div className="flex flex-wrap gap-2 mb-4">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setFile(null); // Reset file on tab change
            }}
            className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-white text-gray-800 shadow-md'
                : 'text-gray-500 hover:bg-white/50'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            {tab.name}
          </button>
        ))}
      </div>
      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={getPlaceholder()}
          className="w-full h-32 p-4 bg-gray-50/80 rounded-lg border border-transparent focus:ring-2 focus:ring-blue-400 focus:bg-white focus:border-transparent transition-all outline-none resize-none"
        />
        {isFileUploadTab && (
          <div className="absolute bottom-4 left-4">
              <input 
                type="file" 
                accept={activeTab === 'image' ? 'image/*' : 'application/pdf,text/plain'} 
                onChange={handleFileChange} 
                ref={fileInputRef} 
                className="hidden" 
              />
              <button 
                onClick={() => fileInputRef.current?.click()} 
                className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
              >
                {file ? file.name : (activeTab === 'image' ? 'Tải lên ảnh' : 'Tải lên tài liệu')}
              </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
          Gemini 2.5 Flash
        </div>
        <button
          onClick={handleSubmit}
          disabled={isLoading || !prompt || (isFileUploadTab && !file)}
          className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-[#6C63FF] to-[#4A6CF7] text-white font-semibold rounded-lg shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out flex items-center justify-center gap-2"
        >
          {isLoading ? 'Đang xử lý...' : 'Bắt đầu tạo'}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};