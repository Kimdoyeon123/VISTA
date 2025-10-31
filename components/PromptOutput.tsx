
import React, { useState } from 'react';
import { CopyIcon } from './icons/CopyIcon';
import { ClipboardCheckIcon } from './icons/ClipboardCheckIcon';

interface PromptOutputProps {
  title: string;
  promptText: string;
  isLoading: boolean;
}

const SkeletonLoader: React.FC = () => (
  <div className="space-y-3 animate-pulse">
    <div className="h-4 bg-gray-700 rounded w-3/4"></div>
    <div className="h-4 bg-gray-700 rounded w-full"></div>
    <div className="h-4 bg-gray-700 rounded w-5/6"></div>
    <div className="h-4 bg-gray-700 rounded w-1/2"></div>
    <div className="h-4 bg-gray-700 rounded w-full mt-4"></div>
    <div className="h-4 bg-gray-700 rounded w-4/5"></div>
  </div>
);

export const PromptOutput: React.FC<PromptOutputProps> = ({ title, promptText, isLoading }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (promptText) {
      navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg shadow-lg flex flex-col h-full">
      <div className="flex justify-between items-center p-4 border-b border-gray-700">
        <h3 className="text-lg font-semibold text-cyan-400">{title}</h3>
        {promptText && !isLoading && (
          <button
            onClick={handleCopy}
            className="p-2 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
            aria-label="프롬프트를 클립보드에 복사"
          >
            {copied ? (
              <ClipboardCheckIcon className="w-5 h-5 text-green-400" />
            ) : (
              <CopyIcon className="w-5 h-5 text-gray-400" />
            )}
          </button>
        )}
      </div>
      <div className="p-4 flex-grow overflow-y-auto">
        {isLoading ? (
          <SkeletonLoader />
        ) : (
          <pre className="whitespace-pre-wrap text-gray-300 font-sans text-sm leading-relaxed">
            {promptText || '생성된 프롬프트가 여기에 표시됩니다...'}
          </pre>
        )}
      </div>
    </div>
  );
};