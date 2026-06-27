export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  x: number;
  y: number;
  width: number | string;
  height: number | string;
  zIndex: number;
  iconName: string; // e.g. "computer", "explorer", "paint", "sweeper", "write", "cube3d"
  appName: AppName;
}

export type AppName = 'corp-web' | 'write' | 'paint' | 'mines' | 'cube3d' | 'readme';

export interface TaskItem {
  id: string;
  title: string;
  iconName: string;
  isActive: boolean;
  appName: AppName;
}

export interface GuestbookEntry {
  name: string;
  comment: string;
  date: string;
}
