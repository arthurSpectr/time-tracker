interface DateFilterProps {
    selectedPeriod: 'today' | 'week' | 'month' | 'all';
    onPeriodChange: (period: 'today' | 'week' | 'month' | 'all') => void;
  }
  
  export const DateFilter = ({ selectedPeriod, onPeriodChange }: DateFilterProps) => {
    const periods = [
      { value: 'today' as const, label: 'Сегодня' },
      { value: 'week' as const, label: 'Неделя' },
      { value: 'month' as const, label: 'Месяц' },
      { value: 'all' as const, label: 'Всё время' },
    ];
  
    return (
      <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
        <div className="flex gap-2">
          {periods.map((period) => (
            <button
              key={period.value}
              onClick={() => onPeriodChange(period.value)}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedPeriod === period.value
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>
    );
  };