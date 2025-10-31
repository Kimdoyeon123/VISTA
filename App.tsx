
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { PromptOutput } from './components/PromptOutput';
import { generatePrompts } from './services/geminiService';
import { HelpModal } from './components/HelpModal';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [directPrompt, setDirectPrompt] = useState<string>('');
  const [vistaPrompt, setVistaPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);

  const handleGeneratePrompts = useCallback(async () => {
    if (!userInput.trim()) {
      setError('영상 아이디어를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setDirectPrompt('');
    setVistaPrompt('');

    try {
      const { directPrompt, vistaPrompt } = await generatePrompts(userInput);
      setDirectPrompt(directPrompt);
      setVistaPrompt(vistaPrompt);
    } catch (err) {
      setError('프롬프트 생성에 실패했습니다. 다시 시도해주세요.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col">
      <Header onHelpClick={() => setIsHelpModalOpen(true)} />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col">
        <PromptInput
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onGenerate={handleGeneratePrompts}
          isLoading={isLoading}
        />
        {error && <p className="text-red-400 text-center mt-4">{error}</p>}
        <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <PromptOutput
            title="기본 프롬프트 (Original)"
            promptText={directPrompt}
            isLoading={isLoading}
          />
          <PromptOutput
            title="VISTA 프롬프트 (Enhanced)"
            promptText={vistaPrompt}
            isLoading={isLoading}
          />
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <div className="flex flex-col items-center justify-center space-y-2">
          <p>Created by GPT PARK | Powered by Gemini & VISTA 방법론</p>
          <a
            href="https://www.youtube.com/@AIFACT-GPTPARK"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-red-500"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            YouTube 바로가기
          </a>
        </div>
      </footer>
      {isHelpModalOpen && <HelpModal onClose={() => setIsHelpModalOpen(false)} />}
    </div>
  );
};

export default App;
