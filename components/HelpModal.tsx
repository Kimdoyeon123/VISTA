
import React from 'react';
import { XIcon } from './icons/XIcon';

interface HelpModalProps {
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div
        className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 id="help-modal-title" className="text-xl font-bold text-cyan-400">
            VISTA Prompt Enhancer 정보
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
            aria-label="도움말 모달 닫기"
          >
            <XIcon className="w-6 h-6 text-gray-400" />
          </button>
        </header>
        <main className="p-6 overflow-y-auto text-gray-300 space-y-4">
          <section>
            <h3 className="text-lg font-semibold text-gray-100 mb-2">이 앱은 무엇인가요?</h3>
            <p>
              이 애플리케이션은 비디오 제작 과정을 강화하기 위해 설계되었습니다. 간단한 비디오 아이디어(한국어)를 입력하면 Google Veo와 같은 고급 텍스트-비디오 AI 모델에 바로 사용할 수 있는 두 가지 강력한 영어 프롬프트로 변환해 줍니다.
            </p>
          </section>
          <section>
            <h3 className="text-lg font-semibold text-gray-100 mb-2">사용 방법</h3>
            <ol className="list-decimal list-inside space-y-1">
              <li>텍스트 상자에 비디오 컨셉을 한국어로 입력하세요.</li>
              <li>'프롬프트 생성' 버튼을 클릭하세요.</li>
              <li>아래 출력 상자에서 즉시 두 가지 유형의 프롬프트를 받아보세요.</li>
            </ol>
          </section>
          <section>
            <h3 className="text-lg font-semibold text-gray-100 mb-2">프롬프트 이해하기</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-cyan-400">기본 프롬프트 (Original)</h4>
                <p>이것은 당신의 아이디어를 명확하고 간결하게 영어 프롬프트로 번역한 것입니다. 텍스트-비디오 모델에서 빠르고 직접적인 결과를 얻는 데 좋습니다.</p>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-400">VISTA 프롬프트 (Enhanced)</h4>
                <p>
                  이것은 VISTA 방법론을 사용하여 만든 전문가 수준의 매우 상세한 프롬프트입니다. AI를 위한 포괄적인 크리에이티브 브리프 역할을 하며, 다음과 같은 세부 정보를 지정합니다:
                </p>
                <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-400 space-y-1">
                  <li><strong>비주얼:</strong> 캐릭터 외모, 배경, 특정 행동, 색상.</li>
                  <li><strong>오디오:</strong> 음향 효과, 주변 소음, 음악 스타일.</li>
                  <li><strong>촬영:</strong> 카메라 앵글, 움직임, 조명.</li>
                  <li><strong>분위기:</strong> 전반적인 분위기와 감성적인 톤.</li>
                  <li><strong>기술적 세부사항:</strong> 비디오 길이 및 기타 제약 조건.</li>
                </ul>
                 <p className="mt-2">더 높은 품질, 더 세밀한 제어, 그리고 예술적으로 특정한 비디오 결과물이 필요할 때 이 강화된 프롬프트를 사용하세요.</p>
              </div>
            </div>
          </section>
          <section>
            <h3 className="text-lg font-semibold text-gray-100 mb-2">참고 자료</h3>
            <p>
              이 앱은 다음 방법론을 참고하여 제작되었습니다:
              <a 
                href="https://g-vista.github.io/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block mt-1 text-cyan-400 hover:underline"
              >
                비디오 반복 자기개선 에이전트(Video Iterative Self Improvement Agent)
              </a>
            </p>
          </section>
        </main>
      </div>
    </div>
  );
};
