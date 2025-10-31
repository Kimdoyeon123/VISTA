
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromptInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onGenerate, isLoading }) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <label htmlFor="video-idea" className="block text-lg font-medium text-gray-300 mb-2 text-center">
        영상 아이디어를 한국어로 입력하세요
      </label>
      <div className="relative">
        <textarea
          id="video-idea"
          rows={4}
          className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-lg shadow-inner focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200 resize-none"
          placeholder="예: 갑자기 쏟아지는 소나기를 맞으며 웃으며 물웅덩이를 첨벙거리는 커플"
          value={value}
          onChange={onChange}
          disabled={isLoading}
        />
      </div>
      <div className="mt-4 flex justify-center">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="inline-flex items-center justify-center px-8 py-3 bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              생성 중...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5 mr-2" />
              프롬프트 생성
            </>
          )}
        </button>
      </div>
    </div>
  );
};