interface NavigationProps {
    activeTab: 'timer' | 'stats';
    onTabChange: (tab: 'timer' | 'stats') => void;
  }
  
  export const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
    return (
      <div className="bg-white rounded-lg shadow-lg p-2 mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => onTabChange('timer')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'timer'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            ⏱️ Таймер
          </button>
          <button
            onClick={() => onTabChange('stats')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'stats'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            📊 Статистика
          </button>
        </div>
      </div>
    );
  };