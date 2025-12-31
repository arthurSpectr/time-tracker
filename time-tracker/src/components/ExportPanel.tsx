import type { TimeEntry, Project } from '../types';
import { exportToCSV, exportToJSON } from '../utils/export';

interface ExportPanelProps {
  entries: TimeEntry[];
  projects: Project[];
}

export const ExportPanel = ({ entries, projects }: ExportPanelProps) => {
  const handleExportCSV = () => {
    if (entries.length === 0) {
      alert('Нет данных для экспорта');
      return;
    }
    exportToCSV(entries, projects);
  };

  const handleExportJSON = () => {
    if (entries.length === 0) {
      alert('Нет данных для экспорта');
      return;
    }
    exportToJSON(entries, projects);
  };

  const handleClearData = () => {
    if (confirm('Вы уверены, что хотите удалить ВСЕ данные? Это действие нельзя отменить!')) {
      localStorage.removeItem('time-tracker-entries');
      localStorage.removeItem('time-tracker-projects');
      window.location.reload();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">⚙️ Настройки</h2>
      
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Экспорт данных</h3>
          <div className="flex gap-3">
            <button
              onClick={handleExportCSV}
              disabled={entries.length === 0}
              className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              📊 Экспорт в CSV
            </button>
            <button
              onClick={handleExportJSON}
              disabled={entries.length === 0}
              className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              📄 Экспорт в JSON
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Экспортируйте данные для анализа в Excel или других программах
          </p>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Опасная зона</h3>
          <button
            onClick={handleClearData}
            className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            🗑️ Удалить все данные
          </button>
          <p className="text-xs text-gray-500 mt-2">
            Удаляет все проекты и записи времени. Действие необратимо!
          </p>
        </div>
      </div>
    </div>
  );
};