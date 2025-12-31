import type { TimeEntry, Project } from '../types';
import { TimeEntryItem } from './TimeEntryItem';

interface TimeEntriesListProps {
  entries: TimeEntry[];
  projects: Project[];
  onDeleteEntry: (id: string) => void;
}

export const TimeEntriesList = ({
  entries,
  projects,
  onDeleteEntry,
}: TimeEntriesListProps) => {
  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-500">
        Пока нет записей. Запустите таймер, чтобы начать отслеживание времени!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        История записей
      </h2>
      {entries.map((entry) => {
        const project = projects.find((p) => p.id === entry.projectId);
        return (
          <TimeEntryItem
            key={entry.id}
            entry={entry}
            project={project}
            onDelete={onDeleteEntry}
          />
        );
      })}
    </div>
  );
};