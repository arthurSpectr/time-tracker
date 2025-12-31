import { useState } from 'react';
import type { Project } from '../types';

interface ProjectManagerProps {
  projects: Project[];
  onAddProject: (name: string, color: string) => void;
  onDeleteProject: (id: string) => void;
}

const COLORS = [
  '#3B82F6', // Синий
  '#8B5CF6', // Фиолетовый
  '#10B981', // Зелёный
  '#F59E0B', // Оранжевый
  '#EF4444', // Красный
  '#EC4899', // Розовый
  '#6366F1', // Индиго
  '#14B8A6', // Бирюзовый
];

export const ProjectManager = ({ projects, onAddProject, onDeleteProject }: ProjectManagerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      onAddProject(newProjectName.trim(), selectedColor);
      setNewProjectName('');
      setSelectedColor(COLORS[0]);
      setIsOpen(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Проекты</h2>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
        >
          {isOpen ? 'Отменить' : '+ Добавить проект'}
        </button>
      </div>

      {isOpen && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название проекта
            </label>
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="Введите название"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Цвет проекта
            </label>
            <div className="flex gap-2">
              {COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    selectedColor === color ? 'scale-125 ring-2 ring-gray-400' : ''
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            Создать проект
          </button>
        </form>
      )}

      <div className="space-y-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <span className="font-medium text-gray-800">{project.name}</span>
            </div>
            <button
              onClick={() => onDeleteProject(project.id)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};