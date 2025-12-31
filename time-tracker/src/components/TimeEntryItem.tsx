import type { TimeEntry, Project } from '../types';
import { formatTime, formatDate } from '../utils/time';

interface TimeEntryItemProps {
  entry: TimeEntry;
  project: Project | undefined;
  onDelete: (id: string) => void;
}

export const TimeEntryItem = ({ entry, project, onDelete }: TimeEntryItemProps) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: project?.color || '#gray' }}
            />
            <span className="font-semibold text-gray-800">
              {project?.name || 'Неизвестный проект'}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-2">
            {entry.description || 'Без описания'}
          </p>
          
          <div className="text-xs text-gray-500">
            {formatDate(entry.startTime)}
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-gray-800 font-mono mb-2">
            {formatTime(entry.duration)}
          </div>
          
          <button
            onClick={() => onDelete(entry.id)}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
};