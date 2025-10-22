import React from 'react';
import { SearchType } from '../types';

interface TabsProps {
  activeTab: SearchType;
  setActiveTab: (tab: SearchType) => void;
}

const TABS = [
  { id: SearchType.Web, label: 'All' },
  { id: SearchType.Images, label: 'Images' },
  { id: SearchType.News, label: 'News' },
];

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex border-b border-slate-700">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          aria-pressed={activeTab === tab.id}
          className={`px-4 py-2 -mb-px text-sm font-medium transition-colors duration-200 ease-in-out border-b-2
            ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
