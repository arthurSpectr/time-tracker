import type { Project } from '../types';

interface ProjectSelectorProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelectProject: (projectId: string) => void;
  disabled?: boolean;
}

export const ProjectSelector = ({
  projects,
  selectedProjectId,
  onSelectProject,
  disabled = false,
}: ProjectSelectorProps) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Проект
      </label>
      <select
        value={selectedProjectId || ''}
        onChange={(e) => onSelectProject(e.target.value)}
        disabled={disabled}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
      >
        <option value="">Выберите проект</option>
        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
          </option>
        ))}
      </select>
    </div>
  );
};