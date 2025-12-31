import type { TimeEntry, Project } from '../types';
import { formatTime } from '../utils/time';

interface StatisticsProps {
  entries: TimeEntry[];
  projects: Project[];
  periodLabel?: string;
}

export const Statistics = ({ entries, projects, periodLabel = '' }: StatisticsProps) => {
  const projectStats = projects.map((project) => {
    const projectEntries = entries.filter((entry) => entry.projectId === project.id);
    const totalSeconds = projectEntries.reduce((sum, entry) => sum + entry.duration, 0);
    const entriesCount = projectEntries.length;

    return {
      project,
      totalSeconds,
      entriesCount,
    };
  }).filter(stat => stat.totalSeconds > 0)
    .sort((a, b) => b.totalSeconds - a.totalSeconds);

  const totalTime = entries.reduce((sum, entry) => sum + entry.duration, 0);
  const totalEntries = entries.length;

  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-500">
        {periodLabel ? `Нет данных за период: ${periodLabel}` : 'Пока нет данных для статистики. Создайте несколько записей!'}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">📊 Статистика</h2>
      {periodLabel && (
        <p className="text-gray-600 mb-6">Период: {periodLabel}</p>
      )}

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Всего записей</div>
          <div className="text-3xl font-bold text-blue-600">{totalEntries}</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Общее время</div>
          <div className="text-3xl font-bold text-green-600 font-mono">
            {formatTime(totalTime)}
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-4">По проектам</h3>
      <div className="space-y-3">
        {projectStats.map(({ project, totalSeconds, entriesCount }) => {
          const percentage = ((totalSeconds / totalTime) * 100).toFixed(1);
          
          return (
            <div key={project.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <span className="font-semibold text-gray-800">{project.name}</span>
                </div>
                <span className="text-2xl font-bold text-gray-800 font-mono">
                  {formatTime(totalSeconds)}
                </span>
              </div>

              <div className="mb-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: project.color,
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-between text-sm text-gray-600">
                <span>{entriesCount} записей</span>
                <span>{percentage}% от общего времени</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};