
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { InfoIcon } from './icons/InfoIcon';

interface HeaderProps {
  onHelpClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onHelpClick }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center relative">
        <SparklesIcon className="w-8 h-8 text-cyan-400 mr-3" />
        <h1 className="text-2xl font-bold text-gray-100 tracking-tight">
          VISTA Prompt Enhancer
        </h1>
        <button
          onClick={onHelpClick}
          className="p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-colors absolute right-4 top-1/2 -translate-y-1/2"
          aria-label="도움말 보기"
        >
          <InfoIcon className="w-6 h-6 text-gray-400" />
        </button>
      </div>
    </header>
  );
};