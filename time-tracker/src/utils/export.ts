import type { TimeEntry, Project } from '../types';
import { formatDate } from './time';

export const exportToCSV = (entries: TimeEntry[], projects: Project[]) => {
  // Заголовки CSV
  const headers = ['Дата', 'Проект', 'Описание', 'Время начала', 'Время окончания', 'Длительность (сек)', 'Длительность (мин)'];
  
  // Формируем строки данных
  const rows = entries.map((entry) => {
    const project = projects.find((p) => p.id === entry.projectId);
    const startTime = entry.startTime.toLocaleTimeString('ru-RU');
    const endTime = entry.endTime ? entry.endTime.toLocaleTimeString('ru-RU') : '-';
    const durationMinutes = Math.round(entry.duration / 60);
    
    return [
      formatDate(entry.startTime),
      project?.name || 'Неизвестный проект',
      entry.description || 'Без описания',
      startTime,
      endTime,
      entry.duration.toString(),
      durationMinutes.toString(),
    ];
  });

  // Объединяем заголовки и строки
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  // Создаём Blob с BOM для корректной кодировки в Excel
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Создаём ссылку для скачивания
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const fileName = `time-tracker-export-${new Date().toISOString().split('T')[0]}.csv`;
  
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (entries: TimeEntry[], projects: Project[]) => {
  const data = {
    exportDate: new Date().toISOString(),
    projects: projects,
    entries: entries,
  };

  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const fileName = `time-tracker-export-${new Date().toISOString().split('T')[0]}.json`;
  
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};