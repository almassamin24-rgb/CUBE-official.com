import React from 'react';
import { Monitor, Globe, Palette, Bomb, FileText, Box, Power, ArrowRightLeft } from 'lucide-react';
import { AppName } from '../types';
import { CubeLogo } from './CubeLogo';

interface RetroStartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (appName: AppName) => void;
  onShutdown: () => void;
  onRestart: () => void;
}

export const RetroStartMenu: React.FC<RetroStartMenuProps> = ({
  isOpen,
  onClose,
  onOpenApp,
  onShutdown,
  onRestart,
}) => {
  if (!isOpen) return null;

  const programs = [
    {
      name: 'CUBE© Official Portal',
      desc: 'Corporate homepage & browser',
      icon: <Globe className="text-blue-700 stroke-[2.5]" size={18} />,
      appName: 'corp-web' as AppName,
    },
    {
      name: 'CUBE© 3D Studio',
      desc: 'Interactive 3D logo spinner',
      icon: <Box className="text-amber-600 stroke-[2.5]" size={18} />,
      appName: 'cube3d' as AppName,
    },
    {
      name: 'CUBE© Write',
      desc: 'Retro rich text editor',
      icon: <FileText className="text-blue-800 stroke-[2.5]" size={18} />,
      appName: 'write' as AppName,
    },
    {
      name: 'CUBE© Paint',
      desc: 'Retro 8-bit image creator',
      icon: <Palette className="text-pink-600 stroke-[2.5]" size={18} />,
      appName: 'paint' as AppName,
    },
    {
      name: 'CUBE© Sweeper',
      desc: 'Win98 classic mine-sweeping',
      icon: <Bomb className="text-neutral-900 stroke-[2.5]" size={18} />,
      appName: 'mines' as AppName,
    },
    {
      name: 'README.txt',
      desc: 'CUBE OS Release notes',
      icon: <FileText className="text-amber-800 stroke-[2.5]" size={18} />,
      appName: 'readme' as AppName,
    },
  ];

  return (
    <>
      {/* Click outside to close */}
      <div className="fixed inset-0 z-40 pointer-events-auto" onClick={onClose} />

      {/* Start Menu Container */}
      <div className="fixed left-2 bottom-[40px] w-[280px] z-50 win98-outset-deep p-1 flex select-none text-black">
        {/* Left Vertical Brand Strip */}
        <div
          className="w-8 shrink-0 flex items-end justify-center py-2"
          style={{
            background: 'linear-gradient(to top, #000080, #0080ff)',
          }}
        >
          <span
            className="text-white font-black text-sm tracking-widest uppercase select-none"
            style={{
              writingMode: 'vertical-lr',
              transform: 'rotate(180deg)',
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
            }}
          >
            CUBE© 98
          </span>
        </div>

        {/* Start Menu Programs / Options */}
        <div className="flex-1 bg-neutral-200 flex flex-col pl-1">
          {/* Header Branding */}
          <div className="flex items-center gap-2 p-2 border-b border-neutral-300 bg-neutral-100 mb-1">
            <CubeLogo size={24} />
            <div>
              <div className="font-extrabold text-xs text-blue-900 leading-none">CUBE® Desktop</div>
              <div className="text-[9px] text-neutral-500 font-semibold mt-0.5">Professional OS 98</div>
            </div>
          </div>

          {/* Program list */}
          <div className="flex-1 flex flex-col gap-0.5">
            <span className="text-[10px] text-neutral-500 uppercase font-black px-2 py-1 leading-none tracking-wider">
              Applications
            </span>
            {programs.map((prog) => (
              <button
                key={prog.appName}
                onClick={() => {
                  onOpenApp(prog.appName);
                  onClose();
                }}
                className="w-full flex items-center gap-3 px-2 py-1.5 text-left hover:bg-[#000080] hover:text-white transition-colors group cursor-pointer"
              >
                <div className="p-1 win98-inset bg-white group-hover:bg-neutral-100">
                  {prog.icon}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-xs">{prog.name}</span>
                  <span className="text-[9px] text-neutral-500 group-hover:text-neutral-200 leading-none">
                    {prog.desc}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Separator */}
          <div className="h-0.5 bg-neutral-400 my-1 mx-1" />

          {/* System Control Options */}
          <div className="flex flex-col gap-0.5 pb-1">
            {/* Restart */}
            <button
              onClick={() => {
                onRestart();
                onClose();
              }}
              className="w-full flex items-center gap-3 px-3 py-1.5 text-left hover:bg-[#000080] hover:text-white transition-colors cursor-pointer text-xs font-bold text-neutral-800 hover:text-white"
            >
              <ArrowRightLeft size={14} className="text-blue-700 hover:text-white shrink-0" />
              <span>Restart System...</span>
            </button>

            {/* Shutdown */}
            <button
              onClick={() => {
                onShutdown();
                onClose();
              }}
              className="w-full flex items-center gap-3 px-3 py-1.5 text-left hover:bg-[#000080] hover:text-white transition-colors cursor-pointer text-xs font-bold text-red-800 hover:text-white"
            >
              <Power size={14} className="text-red-700 hover:text-white shrink-0" />
              <span>Shut Down CUBE...</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
