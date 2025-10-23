
import React from 'react';
import type { View } from '../types';
import { BrainCircuitIcon, BookOpenIcon, ImageIcon } from './icons';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const navItemClasses = "flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer";
  const activeClasses = "bg-blue-600 text-white";
  const inactiveClasses = "hover:bg-gray-700 text-gray-300";

  return (
    <header className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-700">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <BrainCircuitIcon className="h-8 w-8 text-blue-400" />
          <h1 className="text-2xl font-bold text-white tracking-wider">Jarvis</h1>
        </div>
        <nav className="flex items-center space-x-2 bg-gray-900/50 p-1 rounded-xl border border-gray-700">
          <button
            onClick={() => setCurrentView('diary')}
            className={`${navItemClasses} ${currentView === 'diary' ? activeClasses : inactiveClasses}`}
          >
            <BookOpenIcon className="h-5 w-5" />
            <span>Diary</span>
          </button>
          <button
            onClick={() => setCurrentView('editor')}
            className={`${navItemClasses} ${currentView === 'editor' ? activeClasses : inactiveClasses}`}
          >
            <ImageIcon className="h-5 w-5" />
            <span>Image Editor</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
