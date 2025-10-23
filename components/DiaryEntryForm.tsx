
import React, { useState } from 'react';
import { Mood, DiaryEntry } from '../types';

interface DiaryEntryFormProps {
  addEntry: (entry: Omit<DiaryEntry, 'id' | 'timestamp' | 'tags'>) => void;
}

const DiaryEntryForm: React.FC<DiaryEntryFormProps> = ({ addEntry }) => {
  const [text, setText] = useState('');
  const [selectedMood, setSelectedMood] = useState<Mood>(Mood.Happy);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addEntry({ text, mood: selectedMood });
      setText('');
      setSelectedMood(Mood.Happy);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full h-32 p-3 bg-gray-900/50 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        />
        <div className="flex items-center justify-between">
          <div className="space-x-2">
            <span className="text-gray-400">How are you feeling?</span>
            {Object.values(Mood).map((mood) => (
              <button
                type="button"
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`text-2xl p-1 rounded-full transition-transform duration-200 ${selectedMood === mood ? 'bg-blue-600/50 ring-2 ring-blue-400 scale-110' : 'hover:scale-110'}`}
              >
                {mood}
              </button>
            ))}
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-md disabled:bg-gray-500"
            disabled={!text.trim()}
          >
            Save Entry
          </button>
        </div>
      </form>
    </div>
  );
};

export default DiaryEntryForm;
