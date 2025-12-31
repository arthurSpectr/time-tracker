export interface Project {
    id: string;
    name: string;
    color: string;
    createdAt: Date;
  }
  
  export interface TimeEntry {
    id: string;
    projectId: string;
    description: string;
    startTime: Date;
    endTime: Date | null;
    duration: number;
  }
  
  export interface TimerState {
    isRunning: boolean;
    startTime: Date | null;
    projectId: string | null;
    description: string;
  }
  
  // Типы для сериализации (даты как строки)
  export interface ProjectSerialized {
    id: string;
    name: string;
    color: string;
    createdAt: string;
  }
  
  export interface TimeEntrySerialized {
    id: string;
    projectId: string;
    description: string;
    startTime: string;
    endTime: string | null;
    duration: number;
  }