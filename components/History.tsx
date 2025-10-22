import React from 'react';

interface HistoryProps {
    history: string[];
    onItemClick: (query: string) => void;
    onClear: () => void;
}

const History: React.FC<HistoryProps> = ({ history, onItemClick, onClear }) => {
    if (history.length === 0) {
        return null;
    }

    return (
        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg">
            <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Recent Searches</h3>
                <button 
                    onClick={onClear} 
                    className="text-xs text-slate-500 hover:text-red-400 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/50 rounded"
                    aria-label="Clear search history"
                >
                    Clear
                </button>
            </div>
            <div className="flex flex-wrap gap-2">
                {history.map(item => (
                    <button
                        key={item}
                        onClick={() => onItemClick(item)}
                        className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm hover:bg-slate-600 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default History;