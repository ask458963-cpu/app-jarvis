
import React from 'react';
import type { DailyReport } from '../types';
import { WandSparklesIcon } from './icons';

interface DailySummaryProps {
  report: DailyReport | null;
  isLoading: boolean;
  error: string | null;
  onGenerate: () => void;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center space-x-2">
    <div className="w-4 h-4 rounded-full bg-blue-400 animate-pulse"></div>
    <div className="w-4 h-4 rounded-full bg-blue-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
    <div className="w-4 h-4 rounded-full bg-blue-400 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
    <span className="text-gray-300">Jarvis is reflecting...</span>
  </div>
);

const ReportSection: React.FC<{ title: string; items: string[]; emoji: string }> = ({ title, items, emoji }) => {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <h4 className="font-semibold text-lg text-blue-300 mb-2">{emoji} {title}</h4>
      <ul className="list-disc list-inside space-y-1 text-gray-300">
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>
  );
};


const DailySummary: React.FC<DailySummaryProps> = ({ report, isLoading, error, onGenerate }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">End of Day Reflection</h3>
      
      {!report && !isLoading && !error && (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
            <p className="text-gray-400 mb-4">Click the button below to get your AI-powered daily summary.</p>
            <button
              onClick={onGenerate}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-2 px-6 rounded-lg transition-all shadow-lg flex items-center space-x-2"
            >
              <WandSparklesIcon className="h-5 w-5" />
              <span>Generate Report</span>
            </button>
        </div>
      )}

      {isLoading && <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>}
      
      {error && <div className="flex-1 flex items-center justify-center text-red-400 bg-red-900/20 p-4 rounded-md">{error}</div>}

      {report && !isLoading && (
        <div className="space-y-6 overflow-y-auto flex-1">
          <div>
            <h4 className="font-semibold text-lg text-blue-300 mb-2">📊 Daily Summary</h4>
            <p className="text-gray-300">{report.summary}</p>
          </div>
          <ReportSection title="Achievements" items={report.achievements} emoji="✅" />
          <ReportSection title="Challenges" items={report.challenges} emoji="⚠️" />
          <ReportSection title="Suggestions for Tomorrow" items={report.suggestions} emoji="🌱" />
          <button
              onClick={onGenerate}
              className="mt-4 w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Regenerate
          </button>
        </div>
      )}
    </div>
  );
};

export default DailySummary;
