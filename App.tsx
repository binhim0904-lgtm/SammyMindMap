
import React from 'react';
import { useState, useCallback, useMemo } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Header } from './components/Header';
import { InputArea } from './components/InputArea';
import { SuggestionCards } from './components/SuggestionCards';
import { MindMapVisualizer } from './components/MindMapVisualizer';
import { Instructions } from './components/Instructions';
import { BackgroundVisuals } from './components/BackgroundVisuals';
import { FlashcardPanel } from './components/IllustrationPanel';
import { UploadIcon } from './components/icons/UploadIcon';
import type { MindMapNode, InputMode, Flashcard } from './types';
import { fileToGenerativePart } from './utils/fileUtils';

const getMindMapStats = (data: MindMapNode | null) => {
    if (!data) return { rootName: '', mainBranches: 0, totalIdeas: 0 };
    const mainBranches = data.children?.length || 0;
    let totalIdeas = 0;
    const countNodes = (node: MindMapNode) => {
      totalIdeas++;
      if (node.children) {
        node.children.forEach(countNodes);
      }
    };
    countNodes(data);
    return { 
        rootName: data.name, 
        mainBranches, 
        totalIdeas 
    };
};

const formatMindMapForPrompt = (node: MindMapNode, depth = 0): string => {
  let result = `${'  '.repeat(depth)}- ${node.name}\n`;
  if (node.children) {
    for (const child of node.children) {
      result += formatMindMapForPrompt(child, depth + 1);
    }
  }
  return result;
};


const App: React.FC = () => {
  const [mindMapData, setMindMapData] = useState<MindMapNode | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [flashcards, setFlashcards] = useState<Flashcard[] | null>(null);
  const [isGeneratingFlashcards, setIsGeneratingFlashcards] = useState<boolean>(false);
  const [flashcardError, setFlashcardError] = useState<string | null>(null);
  
  const stats = useMemo(() => getMindMapStats(mindMapData), [mindMapData]);

  const handleCreate = useCallback(async (
    mode: InputMode,
    prompt: string,
    file?: File
  ) => {
    setIsLoading(true);
    setError(null);
    setMindMapData(null);
    setFlashcards(null);
    setFlashcardError(null);

    try {
      if (!process.env.API_KEY) {
        throw new Error("API key is missing.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      const contents: { parts: any[] } = { parts: [] };
      let modelName = 'gemini-2.5-flash';
      
      if (mode === 'image' && file) {
        modelName = 'gemini-2.5-flash-image';
        const filePart = await fileToGenerativePart(file);
        contents.parts.push(filePart);
        const instructionText = `Analyze this image and create a detailed mind map based on its content. The user's request is: "${prompt}"`;
        contents.parts.push({ text: instructionText });
      } else if (mode === 'pdf' && file) {
        const allowedTypes = ['application/pdf', 'text/plain'];
        if (!allowedTypes.includes(file.type)) {
            setError(`Unsupported file type: ${file.type}. Please upload a PDF or a plain text file.`);
            setIsLoading(false);
            return;
        }
        const filePart = await fileToGenerativePart(file);
        contents.parts.push(filePart);
        const instructionText = `Analyze this document and create a detailed mind map based on its content. The user's request is: "${prompt}"`;
        contents.parts.push({ text: instructionText });
      } else if (mode === 'web') {
        const instructionText = `Please create a detailed mind map from the following content provided by the user:\n\n---\n\n${prompt}\n\n---`;
        contents.parts.push({ text: instructionText });
      } else { // 'suggestion', 'text'
        contents.parts.push({ text: prompt });
      }
      
      const jsonInstruction = `
      Based on the provided content, generate a mind map.
      The output MUST be a single valid JSON object, and nothing else. Do not wrap it in markdown backticks like \`\`\`json ... \`\`\`.
      The JSON structure must be: { "name": "Root Node", "children": [ { "name": "Child 1", "children": [...] } ] }.
      Ensure node names are concise to avoid visual overlap in the diagram.
      `;
      contents.parts.push({text: jsonInstruction});

      const response = await ai.models.generateContent({
          model: modelName,
          contents: contents,
      });

      let jsonText = response.text.trim();
      if (jsonText.startsWith("```json")) {
        jsonText = jsonText.substring(7);
        if (jsonText.endsWith("```")) {
            jsonText = jsonText.slice(0, -3);
        }
      }
      const data = JSON.parse(jsonText);
      setMindMapData(data);
    } catch (e: any) {
      console.error(e);
      setError(`An error occurred: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleSuggestionClick = useCallback((suggestionPrompt: string) => {
    handleCreate('suggestion', suggestionPrompt);
  }, [handleCreate]);

  const resetState = () => {
    setMindMapData(null);
    setError(null);
    setFlashcards(null);
    setFlashcardError(null);
  }

  const handleGenerateFlashcards = async () => {
    if (!mindMapData) return;

    setIsGeneratingFlashcards(true);
    setFlashcardError(null);
    setFlashcards(null);

    try {
      if (!process.env.API_KEY) {
        throw new Error("API key is missing.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const mindMapText = formatMindMapForPrompt(mindMapData);

      const prompt = `Based on the following mind map about "${mindMapData.name}", generate a set of flashcards to help a student study and memorize the key information. Each flashcard should have a clear question and a concise answer. The questions should test the main concepts and relationships in the mind map.

      Mind Map Content:
      ${mindMapText}
      `;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [{ text: prompt }] },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: {
                  type: Type.STRING,
                  description: 'The question for the front of the flashcard.'
                },
                answer: {
                  type: Type.STRING,
                  description: 'The answer for the back of the flashcard.'
                },
              },
              required: ['question', 'answer'],
            },
          },
        },
      });

      const parsedFlashcards = JSON.parse(response.text);
      if (Array.isArray(parsedFlashcards) && parsedFlashcards.length > 0) {
        setFlashcards(parsedFlashcards);
      } else {
        throw new Error("The AI did not return any flashcards.");
      }
    } catch (e: any) {
      console.error(e);
      setFlashcardError(`Failed to generate flashcards: ${e.message}`);
    } finally {
      setIsGeneratingFlashcards(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#1e293b] overflow-x-hidden" style={{
      backgroundImage: 'radial-gradient(#dbeafe 1px, transparent 1px)',
      backgroundSize: '24px 24px',
    }}>
      <BackgroundVisuals />
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-transparent z-0"></div>
      <div className="relative z-10">
        <Header showCreateNewButton={!!mindMapData} onCreateNew={resetState} />
        <main className="container mx-auto px-4 py-8">
          
          {!mindMapData ? (
            <>
              <div className="text-center">
                <span className="inline-flex items-center bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1 rounded-full">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  TRÌNH TẠO SƠ ĐỒ TƯ DUY AI
                </span>
                <h1 className="text-4xl md:text-6xl font-black text-gray-800 mt-4">
                  Hình dung <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A6CF7] to-[#6C63FF]">mọi thứ</span>
                </h1>
                <p className="max-w-2xl mx-auto mt-4 text-gray-500 text-base md:text-lg">
                  Biến ý tưởng thành bản đồ tư duy rõ ràng, hấp dẫn trong vài giây, từ đầu vào văn bản đến tài liệu.
                </p>
              </div>
              <div className="mt-12">
                <InputArea onCreate={handleCreate} isLoading={isLoading} />
                 {error && <div className="text-red-500 bg-red-100 p-4 rounded-lg w-full max-w-4xl mx-auto mt-4 text-center">{error}</div>}
                <SuggestionCards onSuggestionClick={handleSuggestionClick} />
                <Instructions />
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-8">
              {/* Top Section: Mind Map */}
              <div className="bg-white/70 backdrop-blur-xl p-4 sm:p-6 rounded-2xl shadow-lg border border-gray-200/50">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                   <h2 className="text-lg font-bold text-gray-800 flex items-center gap-3">
                      <span className="w-3 h-3 bg-indigo-500 rounded-full"></span>
                      Sơ đồ tư duy: {mindMapData.name}
                   </h2>
                   <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500">Nhánh chính:</span>
                            <span className="font-semibold text-gray-700">{stats.mainBranches}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500">Tổng ý:</span>
                            <span className="font-semibold text-gray-700">{stats.totalIdeas}</span>
                        </div>
                        <button className="p-2 rounded-md hover:bg-gray-200/50 transition-colors">
                            <UploadIcon className="w-5 h-5 text-gray-500" />
                        </button>
                   </div>
                </div>
                <div className="relative h-[calc(100vh-250px)] min-h-[500px]">
                    <MindMapVisualizer data={mindMapData} />
                </div>
                <div className="text-center text-xs text-gray-400 mt-2">
                    Dùng chuột để di chuyển (Pan) và cuộn để phóng to/thu nhỏ (Zoom)
                </div>
              </div>

              {/* Bottom Section: Flashcards */}
              <FlashcardPanel
                mindMapData={mindMapData}
                onGenerate={handleGenerateFlashcards}
                isGenerating={isGeneratingFlashcards}
                error={flashcardError}
                flashcards={flashcards}
              />
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default App;
