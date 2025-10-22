
import React from 'react';
import { SearchEngine } from '../types';

interface EngineSelectorProps {
  selectedEngine: SearchEngine;
  setEngine: (engine: SearchEngine) => void;
}

const engines = [
  { id: SearchEngine.DuckDuckGo, name: 'DuckDuckGo' },
  { id: SearchEngine.Serper, name: 'Serper (Google)' },
];

const EngineSelector: React.FC<EngineSelectorProps> = ({ selectedEngine, setEngine }) => {
  return (
    <div className="flex justify-center items-center space-x-2 p-1 bg-slate-700 rounded-lg">
      {engines.map((engine) => (
        <button
          key={engine.id}
          onClick={() => setEngine(engine.id)}
          className={`w-full text-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ease-in-out
            ${
              selectedEngine === engine.id
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-600'
            }
          `}
        >
          {engine.name}
        </button>
      ))}
    </div>
  );
};

export default EngineSelector;
