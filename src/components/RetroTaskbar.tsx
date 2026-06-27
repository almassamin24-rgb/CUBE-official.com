import React, { useState, useEffect } from 'react';
import { Volume2, ShieldCheck, MonitorCheck } from 'lucide-react';
import { WindowState } from '../types';
import { CubeLogo } from './CubeLogo';

interface RetroTaskbarProps {
  isStartOpen: boolean;
  onToggleStart: () => void;
  windows: WindowState[];
  onToggleWindow: (id: string) => void;
  activeWindowId: string | null;
}

export const RetroTaskbar: React.FC<RetroTaskbarProps> = ({
  isStartOpen,
  onToggleStart,
  windows,
  onToggleWindow,
  activeWindowId,
}) => {
  const [time, setTime] = useState('');

  // Update clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setTime(`${hours}:${minutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-10 win98-outset bg-[#c0c0c0] flex items-center justify-between px-1 z-50 select-none text-black">
      {/* Start Button & Task Tabs */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0 pr-4">
        {/* Start Button */}
        <button
          onClick={onToggleStart}
          className={`flex items-center gap-1 px-2.5 py-0.5 h-7 font-bold text-sm cursor-pointer select-none ${
            isStartOpen ? 'win98-inset bg-neutral-300 font-extrabold' : 'win98-outset'
          }`}
        >
          <CubeLogo size={16} />
          <span className="text-xs font-black tracking-wide">Start</span>
        </button>

        {/* Vertical divider */}
        <div className="w-[2px] h-6 border-l border-neutral-400 border-r border-white self-center mx-1" />

        {/* Task tabs for active programs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar flex-1">
          {windows.map((win) => {
            const isActive = win.isOpen && activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                onClick={() => onToggleWindow(win.id)}
                className={`flex items-center gap-1.5 px-2 py-1 h-7 max-w-[130px] min-w-[70px] truncate cursor-pointer select-none text-left rounded-xs ${
                  isActive
                    ? 'win98-inset bg-neutral-300 font-bold border-t-[#808080] border-l-[#808080]'
                    : 'win98-outset'
                }`}
              >
                <div className="truncate text-[11px] leading-none text-black select-none">
                  {win.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* System Tray (Clock, network status, sound) */}
      <div className="win98-inset bg-neutral-200 h-7 px-2 flex items-center gap-2 text-xs shrink-0 select-none">
        <Volume2 size={13} className="text-neutral-800" title="Sound: 100%" />
        <ShieldCheck size={13} className="text-emerald-700" title="CUBE Antivirus Active" />
        <MonitorCheck size={13} className="text-blue-800" title="CUBE OS 98 Connected" />
        
        {/* Tiny divider */}
        <div className="w-[1px] h-4 bg-neutral-400 self-center" />

        {/* Real-time formatted clock */}
        <span className="font-mono text-[11px] font-bold text-neutral-800 select-none">
          {time}
        </span>
      </div>
    </div>
  );
};
