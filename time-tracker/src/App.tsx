import { useState } from 'react';
import { Timer } from './components/Timer';
import { ProjectSelector } from './components/ProjectSelector';
import { TaskDescription } from './components/TaskDescription';
import { TimeEntriesList } from './components/TimeEntriesList';
import { ProjectManager } from './components/ProjectManager';
import { Statistics } from './components/Statistics';
import { Navigation } from './components/Navigation';
import { ExportPanel } from './components/ExportPanel';
import { DateFilter } from './components/DateFilter';
import { useLocalStorage } from './hooks/useLocalStorage';
import { filterEntriesByPeriod } from './utils/filters';
import type { Project, TimeEntry, ProjectSerialized, TimeEntrySerialized } from './types';
import { serializeProject, deserializeProject, serializeTimeEntry, deserializeTimeEntry } from './utils/serialize';

const DEFAULT_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Разработка сайта',
    color: '#3B82F6',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Дизайн',
    color: '#8B5CF6',
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Встречи',
    color: '#10B981',
    createdAt: new Date(),
  },
];

function App() {
  const [activeTab, setActiveTab] = useState<'timer' | 'stats'>('timer');
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month' | 'all'>('all');
  const [isRunning, setIsRunning] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [taskDescription, setTaskDescription] = useState('');
  const [startTime, setStartTime] = useState<Date | null>(null);

  const [projectsSerialized, setProjectsSerialized] = useLocalStorage<ProjectSerialized[]>(
    'time-tracker-projects',
    DEFAULT_PROJECTS.map(serializeProject)
  );

  const [entriesSerialized, setEntriesSerialized] = useLocalStorage<TimeEntrySerialized[]>(
    'time-tracker-entries',
    []
  );

  const projects = projectsSerialized.map(deserializeProject);
  const timeEntries = entriesSerialized.map(deserializeTimeEntry);
  const filteredEntries = filterEntriesByPeriod(timeEntries, selectedPeriod);

  const periodLabels = {
    today: 'Сегодня',
    week: 'Последние 7 дней',
    month: 'Последние 30 дней',
    all: 'Всё время',
  };

  const handleStart = () => {
    if (!selectedProjectId) {
      alert('Выберите проект!');
      return;
    }
    setIsRunning(true);
    setStartTime(new Date());
  };

  const handleStop = (elapsedSeconds: number) => {
    if (!selectedProjectId || !startTime) return;

    const newEntry: TimeEntry = {
      id: Date.now().toString(),
      projectId: selectedProjectId,
      description: taskDescription,
      startTime: startTime,
      endTime: new Date(),
      duration: elapsedSeconds,
    };

    setEntriesSerialized([serializeTimeEntry(newEntry), ...entriesSerialized]);
    setIsRunning(false);
    setTaskDescription('');
    setStartTime(null);
  };

  const handleDeleteEntry = (id: string) => {
    setEntriesSerialized(entriesSerialized.filter((entry) => entry.id !== id));
  };

  const handleAddProject = (name: string, color: string) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name,
      color,
      createdAt: new Date(),
    };
    setProjectsSerialized([...projectsSerialized, serializeProject(newProject)]);
  };

  const handleDeleteProject = (id: string) => {
    const hasEntries = timeEntries.some((entry) => entry.projectId === id);
    if (hasEntries) {
      if (!confirm('У этого проекта есть записи времени. Удалить проект и все его записи?')) {
        return;
      }
      setEntriesSerialized(entriesSerialized.filter((entry) => entry.projectId !== id));
    }
    setProjectsSerialized(projectsSerialized.filter((p) => p.id !== id));
    if (selectedProjectId === id) {
      setSelectedProjectId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          ⏱️ Time Tracker
        </h1>

        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === 'timer' ? (
          <>
            <ProjectManager
              projects={projects}
              onAddProject={handleAddProject}
              onDeleteProject={handleDeleteProject}
            />

            <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
              <ProjectSelector
                projects={projects}
                selectedProjectId={selectedProjectId}
                onSelectProject={setSelectedProjectId}
                disabled={isRunning}
              />

              <TaskDescription
                value={taskDescription}
                onChange={setTaskDescription}
                disabled={isRunning}
              />
            </div>

            <div className="mb-8">
              <Timer isRunning={isRunning} onStart={handleStart} onStop={handleStop} />
            </div>

            <TimeEntriesList
              entries={timeEntries}
              projects={projects}
              onDeleteEntry={handleDeleteEntry}
            />
          </>
        ) : (
          <>
            <DateFilter
              selectedPeriod={selectedPeriod}
              onPeriodChange={setSelectedPeriod}
            />
            <Statistics
              entries={filteredEntries}
              projects={projects}
              periodLabel={periodLabels[selectedPeriod]}
            />
            <ExportPanel entries={timeEntries} projects={projects} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;