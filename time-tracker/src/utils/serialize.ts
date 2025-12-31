import type { Project, TimeEntry, ProjectSerialized, TimeEntrySerialized } from '../types';

export const serializeProject = (project: Project): ProjectSerialized => ({
  ...project,
  createdAt: project.createdAt.toISOString(),
});

export const deserializeProject = (serialized: ProjectSerialized): Project => ({
  ...serialized,
  createdAt: new Date(serialized.createdAt),
});

export const serializeTimeEntry = (entry: TimeEntry): TimeEntrySerialized => ({
  ...entry,
  startTime: entry.startTime.toISOString(),
  endTime: entry.endTime ? entry.endTime.toISOString() : null,
});

export const deserializeTimeEntry = (serialized: TimeEntrySerialized): TimeEntry => ({
  ...serialized,
  startTime: new Date(serialized.startTime),
  endTime: serialized.endTime ? new Date(serialized.endTime) : null,
});