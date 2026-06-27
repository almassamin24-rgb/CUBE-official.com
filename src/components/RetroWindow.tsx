import React, { useRef, useState, useEffect } from 'react';
import { Monitor, Globe, Palette, Bomb, FileText, Box, Minimize2, Square, X, RefreshCw } from 'lucide-react';

interface RetroWindowProps {
  id: string;
  title: string;
  isActive: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  x: number;
  y: number;
  width: number | string;
  height: number | string;
  zIndex: number;
  iconName: string;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onDrag: (id: string, x: number, y: number) => void;
  children: React.ReactNode;
}

export const RetroWindow: React.FC<RetroWindowProps> = ({
  id,
  title,
  isActive,
  isMinimized,
  isMaximized,
  x,
  y,
  width,
  height,
  zIndex,
  iconName,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onDrag,
  children,
}) => {
  const windowRef = useRef<HTMLDivElement>(null);
  const titleBarRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Render the appropriate retro icon in the window header
  const renderHeaderIcon = () => {
    const size = 14;
    switch (iconName) {
      case 'computer':
        return <Monitor size={size} className="text-teal-400 stroke-[2.5]" />;
      case 'explorer':
        return <Globe size={size} className="text-blue-300 stroke-[2.5]" />;
      case 'paint':
        return <Palette size={size} className="text-pink-400 stroke-[2.5]" />;
      case 'sweeper':
        return <Bomb size={size} className="text-neutral-900 stroke-[2.5]" />;
      case 'write':
        return <FileText size={size} className="text-blue-100 stroke-[2.5]" />;
      case 'cube3d':
        return <Box size={size} className="text-amber-300 stroke-[2.5]" />;
      default:
        return <FileText size={size} className="text-neutral-200" />;
    }
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMaximized) return;
    onFocus();
    
    // Check if clicking title bar or direct children (but not control buttons)
    const target = e.target as HTMLElement;
    if (target.closest('.window-control-btn')) return;

    setIsDragging(true);
    setDragOffset({
      x: e.clientX - x,
      y: e.clientY - y,
    });
    
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const newX = e.clientX - dragOffset.x;
      const newY = Math.max(0, e.clientY - dragOffset.y); // Prevent dragging under the top screen limit
      
      onDrag(id, newX, newY);
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, id, onDrag, isMaximized]);

  if (isMinimized) return null;

  // Compute layout dimensions
  const style: React.CSSProperties = isMaximized
    ? {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: 'calc(100vh - 40px)', // Leave room for the taskbar at the bottom
        zIndex,
      }
    : {
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        zIndex,
      };

  return (
    <div
      ref={windowRef}
      style={style}
      onClick={onFocus}
      onMouseDown={onFocus}
      className="win98-outset-deep flex flex-col p-[3px] select-none text-sm pointer-events-auto shadow-2xl rounded-sm"
      id={`window-${id}`}
    >
      {/* Title Bar */}
      <div
        ref={titleBarRef}
        onMouseDown={handleMouseDown}
        className={`flex items-center justify-between px-2 py-1 select-none cursor-default ${
          isActive
            ? 'bg-linear-to-r from-[#000080] to-[#1084d0] text-white font-bold'
            : 'bg-linear-to-r from-[#808080] to-[#b0b0b0] text-[#dfdfdf]'
        }`}
      >
        <div className="flex items-center gap-1.5 truncate pr-4">
          {renderHeaderIcon()}
          <span className="truncate text-xs tracking-wide">{title}</span>
        </div>

        {/* Window controls */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Minimize button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="window-control-btn win98-button w-[18px] h-[16px] flex items-center justify-center font-bold text-black"
            title="Minimize"
          >
            <span className="text-[10px] -mt-1">_</span>
          </button>

          {/* Maximize / Restore button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMaximize();
            }}
            className="window-control-btn win98-button w-[18px] h-[16px] flex items-center justify-center font-bold text-black"
            title={isMaximized ? 'Restore' : 'Maximize'}
          >
            {isMaximized ? (
              <RefreshCw size={8} className="stroke-[3]" />
            ) : (
              <Square size={8} className="stroke-[3]" />
            )}
          </button>

          {/* Close button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="window-control-btn win98-button w-[18px] h-[16px] flex items-center justify-center font-bold text-black ml-1 bg-red-100"
            title="Close"
          >
            <X size={10} className="stroke-[3]" />
          </button>
        </div>
      </div>

      {/* Menu bar (Win98 classic: File, Edit, View, Help) */}
      <div className="flex items-center gap-4 px-1.5 py-0.5 border-b border-[#808080] text-[11px] text-black">
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">File</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Edit</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">View</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Help</span>
      </div>

      {/* Window Client Area / Content */}
      <div className="win98-inset flex-1 overflow-auto bg-[#ffffff] relative flex flex-col text-black">
        {children}
      </div>
    </div>
  );
};
