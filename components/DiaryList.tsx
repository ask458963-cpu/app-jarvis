
import React from 'react';
import type { DiaryEntry } from '../types';

interface DiaryListProps {
  entries: DiaryEntry[];
}

const DiaryList: React.FC<DiaryListProps> = ({ entries }) => {
  if (entries.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-400">No entries yet. Add one above to start your journal.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-white mb-4">Today's Entries</h2>
      {entries.map((entry) => (
        <div key={entry.id} className="bg-gray-800/50 p-4 rounded-lg shadow-md border border-gray-700 flex items-start space-x-4">
          <div className="text-3xl mt-1">{entry.mood}</div>
          <div className="flex-1">
            <p className="text-gray-200">{entry.text}</p>
            <div className="text-xs text-gray-500 mt-2">
              {entry.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DiaryList;
